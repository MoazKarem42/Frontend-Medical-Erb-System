/* eslint-disable no-unused-expressions */
/* eslint-disable react/prop-types */
import React from 'react';
import { Dialog, DialogActions, DialogContent, DialogTitle, Button, TextField } from '@mui/material';


const InputDialog = ({ open, onClose, onSubmit, type, value, setValue }) => {
  const handleInputChange = (event) => {
    setValue(event.target.value);
  };

  const handleSubmit = () => {
    onSubmit(value);
    type !== 'link' && setValue('');
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{`Insert ${type}`}</DialogTitle>
      <DialogContent sx={{ width: 500 }}>
        <TextField
          autoFocus
          margin="dense"
          label={type === 'iframe' ? 'Enter iframe HTML or URL' : `Enter ${type} URL`}
          type="url"
          fullWidth
          variant="standard"
          value={value}
          onChange={handleInputChange}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSubmit} disabled={!value.trim()}>
          Insert
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default InputDialog;
