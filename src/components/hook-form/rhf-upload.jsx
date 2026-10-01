import PropTypes from 'prop-types';
import { Controller, useFormContext } from 'react-hook-form';

import FormHelperText from '@mui/material/FormHelperText';

import { alpha, Box } from '@mui/material';
import { Upload, UploadAvatar, UploadBox } from '../upload';

// ----------------------------------------------------------------------

export function RHFUploadAvatar({ name, ...other }) {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <div>
          <UploadAvatar error={!!error} file={field.value} {...other} />

          {!!error && (
            <FormHelperText error sx={{ px: 2, textAlign: 'center' }}>
              {error.message}
            </FormHelperText>
          )}
        </div>
      )}
    />
  );
}

RHFUploadAvatar.propTypes = {
  name: PropTypes.string,
};

export { UploadBox } from '../upload';

// ----------------------------------------------------------------------

export function RHFUploadBox({ name, value, onRemove, sx, helperText, ...other }) {
  const { control } = useFormContext();
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {
        const previewUrl =
          value?.preview ||
          (typeof value === 'string' && value ? value : null) ||
          field.value?.preview ||
          (typeof field.value === 'string' && field.value ? field.value : null);

        const hasError = !!error;

        return (
          <Box sx={{ width: '100%' }}>
            <Box
              display="flex"
              justifyContent="center"
              alignItems="center"
              width="100%"
              sx={{
                borderRadius: 1,
                minHeight: 160,
                bgcolor: (theme) => alpha(theme.palette.grey[500], 0.08),
                border: (theme) =>
                  `dashed 1px ${hasError ? theme.palette.error.main : alpha(theme.palette.grey[500], 0.2)}`,
                backgroundImage: previewUrl ? `url("${previewUrl}")` : 'none',
                backgroundSize: 'contain',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center',
                position: 'relative',
                overflow: 'hidden',
                ...(previewUrl && {
                  '&:after': {
                    content: '""',
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    bgcolor: 'rgba(0,0,0,0.3)',
                    zIndex: 1,
                    opacity: 0,
                    transition: 'opacity 0.3s ease-in-out',
                  },
                  '&:hover': {
                    '&:after': {
                      opacity: 1,
                    },
                    '& > div': {
                      opacity: 1,
                    },
                  },
                }),
                ...sx,
              }}
            >
              <Box
                sx={{
                  zIndex: 2,
                  opacity: previewUrl ? 0 : 1,
                  transition: 'opacity 0.3s ease-in-out',
                }}
              >
                <UploadBox file={field.value} error={hasError} {...other} />
              </Box>
            </Box>

            {(hasError || helperText) && (
              <FormHelperText error={hasError} sx={{ px: 2, textAlign: 'center', mt: 0.5 }}>
                {error ? error.message : helperText}
              </FormHelperText>
            )}
          </Box>
        );
      }}
    />
  );
}

RHFUploadBox.propTypes = {
  name: PropTypes.string,
  value: PropTypes.any,
  onRemove: PropTypes.func,
  sx: PropTypes.object,
  helperText: PropTypes.string,
};

// ----------------------------------------------------------------------

export function RHFUpload({ name, multiple, helperText, sx, hideFiles = false, isOffer, ...other }) {
  const { control } = useFormContext();

  return (
    <Box sx={sx}>
      <Controller
        name={name}
        control={control}
        sx={sx}
        render={({ field, fieldState: { error } }) =>
          multiple ? (
            <Upload
              multiple
              accept={{ 'image/*': [] }}
              files={!hideFiles && field.value}
              error={!!error}
              helperText={
                (!!error || helperText) && (
                  <FormHelperText error={!!error} sx={{ px: 2 }}>
                    {error ? error?.message : helperText}
                  </FormHelperText>
                )
              }
              {...other}
            />
          ) : (
            <Upload
              accept={{ 'image/*': [] }}
              file={field.value}
              error={!!error}
              helperText={
                (!!error || helperText) && (
                  <FormHelperText error={!!error} sx={{ px: 2 }}>
                    {error ? error?.message : helperText}
                  </FormHelperText>
                )
              }
              {...other}
            />
          )
        }
      />
    </Box>
  );
}

RHFUpload.propTypes = {
  helperText: PropTypes.string,
  multiple: PropTypes.bool,
  name: PropTypes.string,
};
