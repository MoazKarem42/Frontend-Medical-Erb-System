
export const usernameStyle = {
  maxWidth: { xs: "160px", md: "220px" },
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
};

export const mainCardStyle = {
  border: '1px solid',
  borderColor: 'system.greyLight',
  borderRadius: .75,
  bgcolor: 'background.paper',
}


export const tableBgStyle = {
  bgcolor: 'background.paper',
  border: '1px solid',
  borderColor: 'system.greyLight',

}


export const mainTabsStyle = {
  width: '100%', mt: 0,
  borderBottom: '1px solid',
  borderColor: 'divider',

  // '& .MuiTabs-indicator': {
  //     bgcolor: 'secondary.main'
  // },

  '&.MuiTabs-root': {
    // bgcolor: 'rgba(255, 255, 255, 0.10)',
    // borderBlock: '1.28px solid #FFFFFF33',
    // borderRadius: { xs: '40px', md: '100px' },
    // boxShadow: '0px 4px 17px -4px #1374A4',
    // height: '56px',
    // display: 'flex',
    // alignItems: 'center',
    // padding: { xs: '0 0rem', md: '0 1rem' },
    gap: 2,
    overflowY: 'hidden',
    overflowX: 'auto',
    '& .MuiButtonBase-root': {
      minWidth: 'fit-content',
      transition: 'all .4s ease',
      fontWeight: 500,
      // mx: 1
    }
  },
  '& .MuiTabs-flexContainer': {
    // px: { xs: 1, md: 2 },
    gap: 1,
    minWidth: 'max-content !important',
  },
  '& .MuiButtonBase-root': {
    color: 'text.secondary'
  },
  '& .MuiButtonBase-root.Mui-selected': {
    color: 'primary.main'
  },
  '& .MuiTabs-indicator': {
    // display: 'none',
    bgcolor: 'primary.main'
  }
}

export const textClipsStyle = {
  maxWidth: { xs: "95%", md: "90%" },
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
};


// Create a style for text clips with dynamic lines and a dynamic height
export const textClipsStyle2 = (lines, height) => ({
  maxWidth: { xs: "95%", md: "90%" },
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
  height: `${height}px`,
  display: '-webkit-box',
  WebkitLineClamp: lines,
  WebkitBoxOrient: 'vertical',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'normal',
  wordBreak: 'break-word',
});


export const permissionBoxStyle = {
  width: '100%',
  '& .MuiFormControlLabel-root': {
    borderBottom: '1px solid',
    borderColor: 'divider',
    mb: 2,
    width: '100%',
  },
  '& .MuiFormControlLabel-label': {
    fontSize: 16,
    fontWeight: 500,
  },
  '& .MuiTreeItem-root': {
    width: '100%',
    mb: 1,
    // borderBottom: '1px solid',
    // borderColor: 'divider',
  },
  '& .MuiTreeItem-content': {
    mb: 1,
    borderBottom: '1px solid',
    borderColor: 'divider',
    padding: '5px 10px',
  
  },
  '& .MuiTreeItem-iconContainer': {
    position: 'absolute',
    right: 4,
  },
  '& .MuiCollapse-root' :{
    paddingInlineStart: 2,
  },
 '& .MuiTreeItem-label': {
    fontSize: 16,
    fontWeight: 500,
  },
  '& .MuiCollapse-root .MuiTreeItem-label': {
    color: 'text.secondary',
  
  }
}