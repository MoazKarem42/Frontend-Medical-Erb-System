import PropTypes from 'prop-types';
import { useSnackbar } from 'notistack';

import Divider from '@mui/material/Divider';
import MenuItem from '@mui/material/MenuItem';
import IconButton from '@mui/material/IconButton';

import { useTranslate } from 'src/locales';
import { mainCardStyle } from 'src/shared';

import { usePermission } from '@/hooks/use-permission';

import Iconify from 'src/components/iconify';
import CustomPopover from 'src/components/custom-popover';

const PrescriptionDropdownActions = ({
  row,
  anchorEl,
  mousePos,
  handleIconClick,
  handleClose,
  onViewDetails,
  onEdit,
  onDelete,
  onWhatsApp,
}) => {
  const { t } = useTranslate();
  const { enqueueSnackbar } = useSnackbar();
  const { haveAccess } = usePermission('prescriptions');

  const canViewDetails = haveAccess('viewDetails');
  const canEdit = haveAccess('edit');
  const canViewPdf = haveAccess('view') || haveAccess('viewDetails');
  const canDownloadPdf = haveAccess('view') || haveAccess('viewDetails');
  const canWhatsApp = haveAccess('whatsapp');
  const canDelete = haveAccess('delete');

  if (!canViewDetails && !canEdit && !canViewPdf && !canDownloadPdf && !canWhatsApp && !canDelete) {
    return null;
  }

  const open = Boolean(anchorEl) || Boolean(mousePos);

  const handleDownloadPdf = async () => {
    handleClose();
    try {
      const [{ pdf }, { saveAs }, { default: PrescriptionPDF }] = await Promise.all([
        import('@react-pdf/renderer'),
        import('file-saver'),
        import('./prescription-pdf'),
      ]);

      const blob = await pdf(<PrescriptionPDF prescription={row} />).toBlob();
      const patientName =
        typeof row.patient === 'object' && row.patient !== null ? row.patient?.name : 'Patient';
      const safeName = String(patientName).replace(/[^a-zA-Z0-9_\u0600-\u06FF]/g, '_');
      saveAs(blob, `Prescription_${safeName}_${row._id || row.id || 'details'}.pdf`);
      enqueueSnackbar(t('prescriptions.toast.pdf_generated_toast'));
    } catch (err) {
      console.error('Failed to generate PDF:', err);
      enqueueSnackbar(t('common.toast_err'), { variant: 'error' });
    }
  };

  const handleViewPdf = async () => {
    handleClose();
    try {
      const [{ pdf }, { default: PrescriptionPDF }] = await Promise.all([
        import('@react-pdf/renderer'),
        import('./prescription-pdf'),
      ]);
      const blob = await pdf(<PrescriptionPDF prescription={row} />).toBlob();
      const url = URL.createObjectURL(blob);
      window.open(url, '_blank');
    } catch (err) {
      console.error('Failed to preview PDF:', err);
      enqueueSnackbar(t('common.toast_err'), { variant: 'error' });
    }
  };

  return (
    <>
      <IconButton
        color={open ? 'primary' : 'default'}
        onClick={handleIconClick}
        sx={{
          ...mainCardStyle,
          height: 22,
          width: 22,
          padding: '4px',
        }}
      >
        <Iconify icon="eva:more-vertical-fill" />
      </IconButton>

      <CustomPopover
        open={open}
        onClose={handleClose}
        anchorEl={anchorEl}
        anchorReference={mousePos ? 'anchorPosition' : 'anchorEl'}
        anchorPosition={mousePos ? { top: mousePos.mouseY, left: mousePos.mouseX } : undefined}
        arrow="right-top"
        PaperProps={{
          sx: { minWidth: 180 },
        }}
      >
        {canViewDetails && (
          <MenuItem
            onClick={() => {
              handleClose();
              onViewDetails(row);
            }}
          >
            {t('prescriptions.actions.view_details')}
          </MenuItem>
        )}

        {canEdit && (
          <MenuItem
            onClick={() => {
              handleClose();
              onEdit(row);
            }}
          >
            {t('prescriptions.actions.edit')}
          </MenuItem>
        )}

        {canDownloadPdf && (
          <MenuItem onClick={handleDownloadPdf}>
            {t('prescriptions.actions.download_pdf')}
          </MenuItem>
        )}

        {canViewPdf && (
          <MenuItem onClick={handleViewPdf}>
            {t('prescriptions.actions.view_pdf')}
          </MenuItem>
        )}

        {canWhatsApp && (
          <MenuItem
            onClick={() => {
              handleClose();
              if (onWhatsApp) onWhatsApp(row);
            }}
          >
            {t('prescriptions.actions.send_whatsapp')}
          </MenuItem>
        )}

        {canDelete && <Divider sx={{ borderStyle: 'dashed' }} />}

        {canDelete && (
          <MenuItem
            onClick={() => {
              handleClose();
              onDelete(row);
            }}
            sx={{ color: 'error.main' }}
          >
            {t('prescriptions.actions.delete')}
          </MenuItem>
        )}
      </CustomPopover>
    </>
  );
};

PrescriptionDropdownActions.propTypes = {
  row: PropTypes.object.isRequired,
  anchorEl: PropTypes.any,
  mousePos: PropTypes.object,
  handleIconClick: PropTypes.func.isRequired,
  handleClose: PropTypes.func.isRequired,
  onViewDetails: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onWhatsApp: PropTypes.func,
};

export default PrescriptionDropdownActions;
