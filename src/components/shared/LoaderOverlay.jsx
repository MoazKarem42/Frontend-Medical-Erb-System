import PropTypes from 'prop-types';
// Material UI Components
import CircularProgress from '@mui/material/CircularProgress';
import Box from '@mui/material/Box';

const LoaderOverlay = ({ height }) => (
    <Box sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: height ?? '100vh',
        position: 'fixed',
        inset: 0,
        bgcolor: 'rgba(255, 255, 255, 0.2)',
        backdropFilter: 'blur(4px)',
        '-webkit-backdrop-filter': 'blur(4px)',
        zIndex: 99,
        // width: '100vw'
    }}>
        <CircularProgress />
    </Box>
)

LoaderOverlay.prototype = {
    height: PropTypes.string
}
export default LoaderOverlay;