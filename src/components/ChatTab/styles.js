export const chatContainerStyles = {
    // bgcolor: 'rgba(30, 30, 30, 0.41)',
    py: 2,
    px:{xs:1, md:2},
    border: '1.29px solid #FFFEFE33',
    background: 'linear-gradient(to right, #1818180a, #7e7e7e08)',
    borderRadius: {xs:'6px', md: '9px'},
    '& .chat-list': {
        minHeight: "300px",
        maxHeight: "450px",
        overflow: "auto",
        '&::-webkit-scrollbar': {
            width: '4px',
        }
    }
}