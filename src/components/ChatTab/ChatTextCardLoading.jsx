import { Skeleton } from "@mui/material"
import Box from "@mui/material/Box"

const ChatTextCardLoading = ({ user, mini }) => {
    return (
        <Box display='flex' alignItems={'flex-end'} flexDirection={user && 'row-reverse'} gap={2} mb={3} mx={1.25}>
            <Skeleton variant='circular' width={mini ? 30 : 40} height={mini ? 30 : 40} sx={{ mr: mini ? 0 : 2 }} />
            <Box p={mini ? 0 : { xs: .75, md: 1.2 }} sx={{
                borderRadius: user ? '10px 10px 0 10px' : '10px 10px 10px 0',
                // backgroundColor: user ? "primary.main" : '#191b31e6',
            }}>
                <Box display='flex' justifyContent='space-between' alignItems='center' sx={{ minWidth: mini ? '180px' : '200px' }} mb={.5}>
                    <Skeleton variant='text' width='80%' />

                    <Skeleton variant='text' width='15%' />
                </Box>


                <Skeleton variant='text' height={10} width={mini ? '120px' : '300px'} />
                <Skeleton variant='text' height={10} width={mini ? '100px' : '320px'} />
                <Skeleton variant='text' height={10} width={mini ? '140px' : '250px'} />
            </Box>
        </Box>
    )
}

export default ChatTextCardLoading