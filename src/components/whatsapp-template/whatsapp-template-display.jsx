import Image from '@/components/image';
import Status from '@/components/status/Status';
import { mainCardStyle } from '@/shared';
import { Box, Chip, Divider, Paper, Stack, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import { useTranslate } from '@/locales';

const WhatsappTemplateDisplay = ({ templateData, showTemplateInfo = true }) => {
  const p = 'whatsapp_campaign.whatsapp_template.details_view.display';
  const { t } = useTranslate();

  const renderComponent = (component) => {
    switch (component.type) {
      case 'HEADER':
        return (
          <Paper sx={{ p: 2.5, ...mainCardStyle }}>
            <Stack spacing={1.5}>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Typography variant="subtitle1" fontWeight={600}>
                  {t(`${p}.header`)}
                </Typography>
                <Chip label={component.format || 'TEXT'} size="small" color="primary" />
              </Stack>
              <Divider />
              <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap' }}>
                {component.text}
              </Typography>
              {component.example?.header_text && component.example.header_text.length > 0 && (
                <Box>
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ mb: 0.5, display: 'block' }}
                  >
                    {t(`${p}.placeholders`)}
                  </Typography>
                  <Chip
                    label={component.example.header_text[0]}
                    size="small"
                    variant="outlined"
                    sx={{ bgcolor: 'background.neutral' }}
                  />
                </Box>
              )}
            </Stack>
          </Paper>
        );

      case 'BODY':
        return (
          <Paper sx={{ p: 2.5, ...mainCardStyle }}>
            <Stack spacing={1.5}>
              <Typography variant="subtitle1" fontWeight={600}>
                {t(`${p}.body`)}
              </Typography>
              <Divider />
              <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap' }}>
                {component.text}
              </Typography>
              {component.example?.body_text &&
                component.example.body_text.length > 0 &&
                component.example.body_text[0]?.length > 0 && (
                  <Box>
                    <Typography
                      variant="caption"
                      color="text.secondary"
                      sx={{ mb: 0.5, display: 'block' }}
                    >
                      {t(`${p}.placeholders`)}
                    </Typography>
                    <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
                      {component.example.body_text[0].map((value, idx) => (
                        <Chip
                          key={idx}
                          label={value}
                          size="small"
                          variant="outlined"
                          sx={{ bgcolor: 'background.neutral' }}
                        />
                      ))}
                    </Stack>
                  </Box>
                )}
            </Stack>
          </Paper>
        );

      case 'FOOTER':
        return (
          <Paper sx={{ p: 2.5, ...mainCardStyle }}>
            <Stack spacing={1.5}>
              <Typography variant="subtitle1" fontWeight={600}>
                {t(`${p}.footer`)}
              </Typography>
              <Divider />
              <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap' }}>
                {component.text}
              </Typography>
            </Stack>
          </Paper>
        );

      case 'BUTTONS':
        return (
          <Paper sx={{ p: 2.5, ...mainCardStyle }}>
            <Stack spacing={1.5}>
              <Typography variant="subtitle1" fontWeight={600}>
                {t(`${p}.buttons`)}
              </Typography>
              <Divider />
              <Stack spacing={1.5}>
                {component.buttons?.map((button, idx) => (
                  <Box
                    key={idx}
                    sx={{
                      p: 1.5,
                      border: '1px solid',
                      borderColor: 'divider',
                      borderRadius: 1,
                      bgcolor: 'background.neutral',
                    }}
                  >
                    <Stack spacing={1}>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Chip label={button.type} size="small" color="primary" variant="outlined" />
                        <Typography variant="body2" fontWeight={500}>
                          {button.text}
                        </Typography>
                      </Stack>
                      {button.url && (
                        <Typography variant="caption" color="text.secondary">
                          {t(`${p}.url_label`)} {button.url}
                        </Typography>
                      )}
                      {button.phone_number && (
                        <Typography variant="caption" color="text.secondary">
                          {t(`${p}.phone_label`)} {button.phone_number}
                        </Typography>
                      )}
                    </Stack>
                  </Box>
                ))}
              </Stack>
            </Stack>
          </Paper>
        );

      default:
        return null;
    }
  };

  if (!templateData) {
    return null;
  }

  return (
    <Stack spacing={3}>
      {/* Template Info */}
      {showTemplateInfo && (
        <Paper sx={{ p: 2.5, ...mainCardStyle }}>
          <Stack spacing={2}>
            <Typography variant="h6">{t(`${p}.template_information`)}</Typography>
            <Divider />
            <Stack spacing={4}>
              <Stack direction="row" spacing={4} flexWrap="wrap">
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    {t(`${p}.language`)}
                  </Typography>
                  <Typography variant="body2" fontWeight={500}>
                    {templateData?.language?.toUpperCase() || t(`${p}.not_available`)}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    {t(`${p}.category`)}
                  </Typography>
                  <Typography variant="body2" fontWeight={500}>
                    {templateData?.category || t(`${p}.not_available`)}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    {t(`${p}.status`)}
                  </Typography>
                  <Status status={templateData?.status} />
                </Box>
              </Stack>
              <Stack direction="row" spacing={4} flexWrap="wrap">
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    {t(`${p}.created_at`)}
                  </Typography>
                  <Typography variant="body2" fontWeight={500}>
                    {templateData?.created_at
                      ? new Date(templateData.created_at).toLocaleString()
                      : t(`${p}.not_available`)}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    {t(`${p}.updated_at`)}
                  </Typography>
                  <Typography variant="body2" fontWeight={500}>
                    {templateData?.updated_at
                      ? new Date(templateData.updated_at).toLocaleString()
                      : t(`${p}.not_available`)}
                  </Typography>
                </Box>
              </Stack>
            </Stack>
          </Stack>
        </Paper>
      )}

      {/* Header Media (image or video) */}
      {templateData?.header_image_url && (
        <Paper sx={{ p: 2.5, ...mainCardStyle }}>
          <Stack spacing={1.5}>
            <Typography variant="subtitle1" fontWeight={600}>
              {templateData?.header_media_type === 'video'
                ? t(`${p}.header_video`)
                : t(`${p}.header_image`)}
            </Typography>
            <Divider />
            <Box sx={{ width: '100%', maxWidth: 400 }}>
              {templateData?.header_media_type === 'video' ? (
                <Box
                  component="video"
                  src={templateData.header_image_url}
                  controls
                  sx={{
                    width: 1,
                    maxHeight: 320,
                    borderRadius: 1,
                    bgcolor: 'common.black',
                  }}
                />
              ) : (
                <Image src={templateData.header_image_url} alt={t(`${p}.header_image`)} />
              )}
            </Box>
          </Stack>
        </Paper>
      )}

      {/* Template Components */}
      <Stack spacing={3}>
        {templateData?.components?.map((component, idx) => (
          <Box key={idx}>{renderComponent(component)}</Box>
        ))}
      </Stack>

      {/* Carousel Images */}
      {templateData?.carousel_images_urls?.length > 0 && (
        <Stack spacing={3}>
          <Typography variant="h6">{t(`${p}.carousel_images`)}</Typography>
          <Divider />
          <Stack direction="row" spacing={3} flexWrap="wrap">
            {templateData?.carousel_images_urls?.map((image, idx) => (
              <Box key={idx} sx={{ width: 150, height: 150 }}>
                <Image src={image} alt={`${t(`${p}.carousel_image`)} ${idx + 1}`} />
              </Box>
            ))}
          </Stack>
        </Stack>
      )}
    </Stack>
  );
};

WhatsappTemplateDisplay.propTypes = {
  templateData: PropTypes.object,
  showTemplateInfo: PropTypes.bool,
};

export default WhatsappTemplateDisplay;
