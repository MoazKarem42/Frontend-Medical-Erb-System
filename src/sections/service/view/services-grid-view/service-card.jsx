import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';

import { mainCardStyle } from 'src/shared';

import Iconify from 'src/components/iconify';

import useServiceCard from '../../hooks/use-service-card';
import ServiceDropdownActions from '../../service-dropdown-actions';
import { usePermission } from 'src/hooks/use-permission';

const ServiceCard = ({ row, onEdit, onViewDetails, onDelete }) => {
  const { haveAccess } = usePermission('services');
  const canViewDetails = haveAccess('viewDetails');

  const {
    id,
    name,
    description,
    categoryName,
    formattedPrice,
    formattedDuration,
    branchName,
    anchorEl,
    mousePos,
    handleContextMenu,
    handleIconClick,
    handleClose,
  } = useServiceCard({ row });

  return (
    <Box
      onContextMenu={handleContextMenu}
      sx={{
        ...mainCardStyle,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
      p={2}
    >
      <Box>
        {/* Header Section */}
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={1}>
          <Stack
            onClick={canViewDetails ? () => onViewDetails(row) : undefined}
            direction="row"
            spacing={1.5}
            sx={{ flex: 1, cursor: canViewDetails ? 'pointer' : 'default', minWidth: 0, alignItems: 'center' }}
          >
            <Avatar
              sx={{
                width: 44,
                height: 44,
                borderRadius: 1,
                bgcolor: 'primary.lighter',
                flexShrink: 0,
              }}
            >
              <Iconify color="primary.main" icon="solar:medical-kit-bold" width={24} />
            </Avatar>
            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600 }} noWrap>
                {name}
              </Typography>
              {id && (
                <Typography variant="caption" color="text.secondary" noWrap>
                  #{id.substring(id.length - 8)}
                </Typography>
              )}
            </Box>
          </Stack>

          <Box sx={{ flexShrink: 0 }}>
            <ServiceDropdownActions
              data-action="dropdown"
              {...{
                row,
                onEdit,
                onViewDetails,
                onDelete,
                anchorEl,
                mousePos,
                handleIconClick,
                handleClose,
              }}
            />
          </Box>
        </Stack>

        {/* Body Details Section */}
        <Stack spacing={1} mt={2}>
          {/* Branch */}
          <Stack direction="row" alignItems="center" spacing={0.75}>
            <Iconify
              icon="fluent:branch-16-filled"
              width={16}
              color="primary.main"
              sx={{ flexShrink: 0 }}
            />
            <Typography variant="body2" color="textSecondary" noWrap>
              {branchName}
            </Typography>
          </Stack>

          {/* Duration */}
          <Stack direction="row" alignItems="center" spacing={0.75}>
            <Iconify
              icon="solar:clock-circle-bold"
              width={16}
              color="info.main"
              sx={{ flexShrink: 0 }}
            />
            <Typography variant="body2" color="textSecondary" noWrap>
              {formattedDuration}
            </Typography>
          </Stack>

          {/* Description Snippet */}
          {description && (
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                fontSize: 13,
                mt: 0.5,
              }}
            >
              {description}
            </Typography>
          )}
        </Stack>
      </Box>

      {/* Footer Badges & Price */}
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        mt={2}
        sx={{ pt: 1, borderTop: '1px dashed', borderColor: 'divider' }}
      >
        <Chip
          size="small"
          label={categoryName}
          color="primary.main"
          variant="soft"
          sx={{ fontSize: 11, fontWeight: 600 }}
        />

        <Typography variant="subtitle1" fontWeight={700} color="success.dark">
          {formattedPrice}
        </Typography>
      </Stack>
    </Box>
  );
};

ServiceCard.propTypes = {
  row: PropTypes.object.isRequired,
  onEdit: PropTypes.func.isRequired,
  onViewDetails: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default ServiceCard;
