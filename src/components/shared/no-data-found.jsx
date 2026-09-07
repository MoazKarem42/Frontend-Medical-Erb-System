import { Box, Typography } from '@mui/material';
import { mainCardStyle } from "src/shared";

const NoDataFound = ({ title }) => {
    return (
        <>
            <Box width={'100%'} sx={mainCardStyle} p={{ xs: 4, lg: 5 }}>
                <Typography variant='h5' align='center' color='error.main'>
                    {title ?? 'No Data Found'}
                </Typography>
            </Box>
        </>
    )
}

export default NoDataFound;