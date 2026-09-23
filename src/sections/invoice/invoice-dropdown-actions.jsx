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

const InvoiceDropdownActions = ({
  row,
  anchorEl,
  mousePos,
  handleIconClick,
  handleClose,
  onViewDetails,
  onEdit,
  onDelete,
}) => {
  const { t } = useTranslate();
  const { enqueueSnackbar } = useSnackbar();
  const { haveAccess } = usePermission('invoices');

  const canView = haveAccess('viewDetails');
  const canEdit = haveAccess('edit');
  const canDelete = haveAccess('delete');
  const canDownloadPdf = haveAccess('view') || haveAccess('viewDetails');
  const canViewPdf = haveAccess('view') || haveAccess('viewDetails');

  if (!canView && !canEdit && !canDelete && !canDownloadPdf && !canViewPdf) {
    return null;
  }

  const open = Boolean(anchorEl) || Boolean(mousePos);

  const handleDownloadPdf = async () => {
    handleClose();
    try {
      const [{ pdf }, { saveAs }, { default: InvoicePDF }] = await Promise.all([
        import('@react-pdf/renderer'),
        import('file-saver'),
        import('./invoice-pdf'),
      ]);

      const blob = await pdf(<InvoicePDF invoice={row} />).toBlob();
      const safeInvoiceNum = row.invoiceNumber || (row._id || row.id || 'INV').substring(0, 8);
      saveAs(blob, `Invoice_${safeInvoiceNum}.pdf`);
      enqueueSnackbar(t('invoices.toast.pdf_generated_toast') || 'Invoice PDF downloaded successfully');
    } catch (err) {
      console.error('Failed to generate PDF:', err);
      enqueueSnackbar(t('common.toast_err') || 'Error generating PDF', { variant: 'error' });
    }
  };

  const handleViewPdf = async () => {
    handleClose();
    try {
      const [{ pdf }, { default: InvoicePDF }] = await Promise.all([
        import('@react-pdf/renderer'),
        import('./invoice-pdf'),
      ]);

      const blob = await pdf(<InvoicePDF invoice={row} />).toBlob();
      const url = URL.createObjectURL(blob);
      window.open(url, '_blank');
    } catch (err) {
      console.error('Failed to preview PDF:', err);
      enqueueSnackbar(t('common.toast_err') || 'Error generating PDF', { variant: 'error' });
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
          sx: { minWidth: 160 },
        }}
      >
        {canView && (
          <MenuItem
            onClick={() => {
              handleClose();
              onViewDetails(row);
            }}
          >
            {t('invoices.actions.view_details') || 'View Details'}
          </MenuItem>
        )}

        {canEdit && (
          <MenuItem
            onClick={() => {
              handleClose();
              onEdit(row);
            }}
          >
            {t('invoices.actions.edit') || 'Edit'}
          </MenuItem>
        )}

        {canDownloadPdf && (
          <MenuItem onClick={handleDownloadPdf}>
            {t('invoices.actions.download_pdf') || 'Download PDF'}
          </MenuItem>
        )}

        {canViewPdf && (
          <MenuItem onClick={handleViewPdf}>
            {t('invoices.actions.view_pdf') || 'View PDF'}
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
            {t('invoices.actions.delete') || 'Delete'}
          </MenuItem>
        )}
      </CustomPopover>
    </>
  );
};

InvoiceDropdownActions.propTypes = {
  row: PropTypes.object.isRequired,
  anchorEl: PropTypes.any,
  mousePos: PropTypes.object,
  handleIconClick: PropTypes.func.isRequired,
  handleClose: PropTypes.func.isRequired,
  onViewDetails: PropTypes.func.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default InvoiceDropdownActions;
