import PropTypes from 'prop-types';
import { useEffect } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import Avatar from '@mui/material/Avatar';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';

import PopupModal from 'src/components/base-popup-modal/popup-modal';
import Iconify from 'src/components/iconify';
import Status from 'src/components/status/Status';
import { useGetContactById } from 'src/services/contact/queries';
import { queryClient } from 'src/utils/react-query';
import { useTranslate } from 'src/locales';
import { getContactStatus } from './contact-status-dropdown';

export default function ContactDetailsPopup({ handleClose, open, data = {}, onReply }) {
  const { t } = useTranslate();
  const contactId = data?._id || data?.id;

  const { data: detailData, isLoading } = useGetContactById(contactId, Boolean(open && contactId));

  const contact = detailData?.data || data || {};
  const {
    _id,
    name,
    email,
    phone,
    subject,
    message,
    status,
    isRead,
    reply,
    user,
    createdAt,
  } = contact;

  // Since backend marks isRead: true upon opening single message, refresh the list queries
  useEffect(() => {
    if (open && contactId) {
      queryClient.invalidateQueries({ queryKey: ['all-contacts'] });
    }
  }, [open, contactId]);

  const formatDate = (dateString) => {
    if (!dateString) return '—';
    try {
      return new Date(dateString).toLocaleString();
    } catch {
      return dateString;
    }
  };

  return (
    <PopupModal
      width="large"
      title={t('contacts.message_details') || 'Contact Message Details'}
      handleClose={handleClose}
      open={open}
    >
      <Stack spacing={3} sx={{ pt: 1, maxHeight: '75vh', overflowY: 'auto', pr: 0.5 }}>
        {/* Header Section */}
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          alignItems={{ xs: 'flex-start', sm: 'center' }}
          justifyContent="space-between"
          spacing={2}
        >
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar
              variant="rounded"
              sx={{
                width: 56,
                height: 56,
                bgcolor: 'primary.lighter',
                color: 'primary.main',
                fontWeight: 700,
                fontSize: '1.25rem',
              }}
            >
              {name ? name.charAt(0).toUpperCase() : <Iconify icon="solar:letter-bold" width={28} />}
            </Avatar>
            <Box>
              <Typography variant="h6">{name || '—'}</Typography>
              <Typography variant="body2" color="text.secondary">
                {email || '—'} {phone ? `• ${phone}` : ''}
              </Typography>
            </Box>
          </Stack>

          <Stack direction="row" spacing={1} alignItems="center">
            <Status status={getContactStatus(contact)} statusLabel={status} />
            <Chip
              size="small"
              label={isRead ? t('contacts.read') || 'Read' : t('contacts.unread') || 'Unread'}
              color={isRead ? 'default' : 'error'}
              variant="soft"
            />
          </Stack>
        </Stack>

        <Divider />

        {/* Sender and Link Info */}
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <Typography variant="caption" color="text.secondary">
              {t('contacts.fields.sender_name') || 'Sender Name'}
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {name || '—'}
            </Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography variant="caption" color="text.secondary">
              {t('contacts.fields.email') || 'Email Address'}
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {email || '—'}
            </Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography variant="caption" color="text.secondary">
              {t('contacts.fields.phone') || 'Phone'}
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {phone || '—'}
            </Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography variant="caption" color="text.secondary">
              {t('contacts.fields.date') || 'Received Date'}
            </Typography>
            <Typography variant="body2" fontWeight={500}>
              {formatDate(createdAt)}
            </Typography>
          </Grid>
        </Grid>

        {/* Linked User Account info (if user was logged in) */}
        {user && (
          <Box sx={{ p: 2, bgcolor: 'background.neutral', borderRadius: 1.5 }}>
            <Stack direction="row" alignItems="center" spacing={1} mb={1}>
              <Iconify icon="solar:user-id-bold" sx={{ color: 'primary.main' }} />
              <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                {t('contacts.linked_account') || 'Linked User Account'}
              </Typography>
            </Stack>
            <Typography variant="body2">
              {user.name} ({user.email})
            </Typography>
            {user._id && (
              <Typography variant="caption" color="text.secondary">
                {t('common.id') || 'ID'}: {user._id}
              </Typography>
            )}
          </Box>
        )}

        {/* Subject & Message */}
        <Box>
          <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', fontWeight: 600 }}>
            {t('contacts.fields.subject') || 'Subject'}
          </Typography>
          <Typography variant="subtitle1" sx={{ mt: 0.5, fontWeight: 600 }}>
            {subject || '—'}
          </Typography>
        </Box>

        <Box>
          <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', fontWeight: 600 }}>
            {t('contacts.fields.message') || 'Message Content'}
          </Typography>
          <Typography
            variant="body2"
            sx={{
              mt: 1,
              p: 2,
              borderRadius: 1.5,
              bgcolor: 'background.neutral',
              whiteSpace: 'pre-wrap',
              lineHeight: 1.7,
            }}
          >
            {message || '—'}
          </Typography>
        </Box>

        {/* Admin Reply (if present) */}
        {reply && (
          <Box sx={{ p: 2, bgcolor: 'success.lighter', borderRadius: 1.5, border: '1px solid', borderColor: 'success.light' }}>
            <Stack direction="row" alignItems="center" spacing={1} mb={0.75}>
              <Iconify icon="solar:reply-bold" sx={{ color: 'success.dark' }} />
              <Typography variant="subtitle2" sx={{ color: 'success.dark', fontWeight: 700 }}>
                {t('contacts.admin_reply') || 'Admin Reply'}
              </Typography>
            </Stack>
            <Typography variant="body2" sx={{ color: 'text.primary', whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>
              {reply}
            </Typography>
          </Box>
        )}

        <Divider />

        {/* Footer Actions */}
        <Stack direction="row" spacing={2} justifyContent="flex-end">
          <Button onClick={handleClose} variant="outlined" color="inherit">
            {t('common.close') || 'Close'}
          </Button>
          <Button
            variant="contained"
            startIcon={<Iconify icon="solar:reply-bold" />}
            onClick={() => {
              handleClose();
              onReply?.(contact);
            }}
          >
            {reply ? t('contacts.edit_reply') || 'Edit Reply' : t('contacts.send_reply') || 'Reply / Update'}
          </Button>
        </Stack>
      </Stack>
    </PopupModal>
  );
}

ContactDetailsPopup.propTypes = {
  handleClose: PropTypes.func.isRequired,
  open: PropTypes.bool.isRequired,
  data: PropTypes.object,
  onReply: PropTypes.func,
};
