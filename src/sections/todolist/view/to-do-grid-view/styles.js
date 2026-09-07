
export const ToDoColumnTitle = (theme) => ({
    mb: 1,
    textTransform: 'capitalize',
    borderBottom: `1px solid ${theme.palette.grey[400]}`,
    pb: 1.5,

    '& .bullet': {
        borderRadius: '50%',
        width: 10,
        height: 10,
    },
    '& .count': {
        bgcolor: 'background.paper',
        borderRadius: '50%',
        width: 20,
        height: 20,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    }
});


export const ToDoCardStyles = (theme, isDragging) => ({
    bgcolor: 'background.paper',
    borderRadius: '16px',
    boxShadow: '48px 27px 74px 0 #0815341F',
    padding: '1rem',
    position: 'relative',
    opacity: isDragging ? 0.9 : 1,

    // boxShadow: isDragging
    //   ? '0px 4px 16px rgba(0,0,0,0.2)'
    //   : '0px 2px 6px rgba(0,0,0,0.1)',
    mb: 3,
    cursor: 'grab',
    transition: 'box-shadow 0.2s',


    // overflow: 'hidden',
    // '&::before': {
    //     content: "''",
    //     position: 'absolute',
    //     boxShadow: '48px 27px 74px 0 #0815341F',
    //     bgcolor: 'system.pinkLight',
    //     border: `1px dashed ${theme.palette.system.pink}`,
    //     width: '100%',
    //     height: '100%',
    //     zIndex:-1

    // }
})