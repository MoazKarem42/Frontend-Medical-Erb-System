import { Link } from 'react-router-dom';
import dayjs from "dayjs"
import relativeTime from 'dayjs/plugin/relativeTime';
dayjs.extend(relativeTime);

import Typography from "@mui/material/Typography"
import Avatar from "@mui/material/Avatar"
import Box from "@mui/material/Box"
import { usernameStyle } from 'src/shared';

const ChatTextCard = ({ user, message, mini }) => {

    return (
        <Box display='flex' alignItems={'flex-start'} flexDirection={user && 'row-reverse'}
            gap={mini ? { xs: .5, md: 1 } : { xs: .5, md: 1 }} mb={mini ? { xs: 1, md: 2 } : { xs: 2.5, md: 3 }}
            mx={mini ? .75 : 1.25}
        >
            {!user && <Avatar
                src={message.user?.avatar}
                alt={message.user?.username}
                sx={{
                    width: mini ? { xs: 28, md: 33 } : { xs: 33, md: 43 },
                    height: mini ? { xs: 28, md: 33 } : { xs: 33, md: 43 },
                    backgroundColor: user ? "primary.main" : mini ? "common.darkColor" : "text.dark",
                    color: '#D9D9D9',
                    fontSize: mini && '0px'
                }}
            />}

            <Box sx={{
                borderRadius: user ? '10px 10px 0 10px' : '10px 10px 10px 0',
                // backgroundColor: user ? "primary.main" : mini ? "common.darkColor" : '#191b31e6',
                border: '1px solid',
                borderColor: 'black',
            }}>
                <Box display='flex' justifyContent='space-between' alignItems='center' gap={mini ? 1.5 : 3} sx={{ minWidth: mini ? '170px' : '200px' }} mb={.5}>
                    {!mini && !user && <Typography variant='subtitle1' p={mini ? { xs: .75, md: 1 } : { xs: .75, md: 1.2 }} fontWeight={600}
                        component={Link} to={`/users/${message?.user?.id}`}
                        color='primary.main'
                        title={message?.user?.username} mb={0} sx={{
                            ...usernameStyle,
                            maxWidth: { xs: '200px', md: '400px' },
                            textDecoration: 'none',
                            transition: 'all 0.3s ease',
                            borderBottom: '1px solid #000',
                            width: '100%',

                            '&:hover': {
                                opacity: 0.85
                            }
                        }}>
                        {message?.user?.username}
                    </Typography>
                    }
                    {/* {!mini && <Typography variant='caption' align="center" color={!user && "text.secondary"}>
                        {dayjs(new Date(message?.timestamp)).fromNow(true)} {t('shared.ago')}
                    </Typography>} */}
                </Box>

                <Typography variant='subtitle2' fontWeight={500} sx={{ lineHeight: 1.1 }} p={mini ? { xs: .75, md: 1 } : { xs: .75, md: 1.2 }} >
                    {message?.message}
                </Typography>
                {/* {mini && <Typography sx={{ fontSize: '12px !important', mt:1 }} align="end" color={!user && "text.secondary"}>
                    {dayjs(new Date(message?.timestamp)).fromNow(true)} {t('shared.ago')}
                </Typography>} */}
            </Box>
        </Box >
    )
}

export default ChatTextCard