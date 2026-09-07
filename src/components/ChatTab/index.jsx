import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useEffect, useRef, useState } from "react";

import { LoadingButton } from "@mui/lab";
import { Container } from "@mui/material";
import Cookies from "js-cookie";
import ChatTextCard from "./ChatTextCard";
import ChatTextCardLoading from "./ChatTextCardLoading";
import { chatContainerStyles } from "./styles";


// import EmojiPicker from 'emoji-picker-react';
import EmojiSelector from "../EmojiSelector";




const ChatTab = ({ roomId, roomType, userData, isLoading, data, isNotMember }) => {

    const [inputValue, setInputValue] = useState();
    const chatSocket = useRef(null);
    const [messageSending, setMessageSending] = useState(false);

    const [chatList, setChatList] = useState([])
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);

    const token = Cookies.get('access_token');

    const chatWindowContainerRef = useRef(null);
    const emojisContainerRef = useRef(null);


    // const handleEmojiClick = (emojiData) => {
    //     setInputValue((prev) =>prev? prev + emojiData.emoji: emojiData.emoji);
    //   };

    useEffect(() => {
        if (data) {
            setChatList(data);
            setTimeout(() => {
                if (chatWindowContainerRef.current) {
                    chatWindowContainerRef.current.scrollTop = chatWindowContainerRef.current.scrollHeight;
                }
            }, 0);
        }
    }, [data])


    useEffect(() => {
        // Create the WebSocket connection
        chatSocket.current = new WebSocket(
            `${import.meta.env.VITE_API_URL}/ws/chat/${roomType}/${roomId}/?token=${token}`
        );

        // Print to console when WebSocket connection is established
        chatSocket.current.onopen = () => {
            console.log("WebSocket connection opened");
        };


        // Handle incoming messages
        chatSocket.current.onmessage = (event) => {
            const data = JSON.parse(event.data);
            setChatList((prevChatList) => [...prevChatList, data]);
            // queryClient.invalidateQueries(['chat-history']);
            setMessageSending(false)
            setTimeout(() => {
                if (chatWindowContainerRef.current) {
                    chatWindowContainerRef.current.scrollTop = chatWindowContainerRef.current.scrollHeight;
                }
            }, 600);
        };

        // Handle WebSocket close event
        chatSocket.current.onclose = () => {
            console.log('WebSocket connection closed');
        };

        // Cleanup WebSocket connection on component unmount
        return () => chatSocket.current.close();
    }, [roomType, roomId, token])

    const onSubmit = () => {
        setMessageSending(true)
        // Send the message to the WebSocket server
        if (chatSocket.current.readyState === WebSocket.OPEN) {
            chatSocket.current.send(JSON.stringify({ message: inputValue }));
        }

        setInputValue('');
    };


    // useEffect(() => {
    //     const handleClickOutside = (e) => {
    //       if (!emojisContainerRef.current.contains(e.target)) {
    //         setShowEmojiPicker(false);
    //       }
    //     };
    //     document.addEventListener('mousedown', handleClickOutside);
    //     return () => document.removeEventListener('mousedown', handleClickOutside);
    //   }, []);


    return (
        <Container sx={{mt: {xs:6, md:8}}}>
            <Box sx={chatContainerStyles}>
                {/* <Typography variant="h4" sx={{ mb: 4 }}>{title}</Typography> */}

                <Box className='chat-list' ref={chatWindowContainerRef}>
                    {isLoading && <>
                        <ChatTextCardLoading />
                        <ChatTextCardLoading />
                        <ChatTextCardLoading user />
                        <ChatTextCardLoading />
                    </>}

                    {!isLoading && (!chatList || chatList.length === 0) && <Box sx={{ mt: 4, mb: 4, display: 'flex', justifyContent: 'center' }}>
                        <Typography variant="h6">No Message</Typography>
                    </Box>}

                    {!isLoading && chatList?.length > 0 && chatList.map((message, index) => (
                        <ChatTextCard key={message.id} message={message} user={message.user?.id === userData?.id}  />
                    ))}
                </Box>

                {/* Chat Input Text */}
                <Box component='form' sx={{
                    // bgcolor: 'common.darkColor',
                    // borderRadius: '14px',
                    // boxShadow: '0px 0px 20px #5d5d5d1a'
                    borderTop: '1.29px solid rgba(255, 255, 255, 0.20)',
                }} mt={3} display='flex' alignItems='center' gap={2} p={{xs:1, md:2}}>
                    <Box display='flex' alignItems='center' flex={1} gap={1}>
                

                    <EmojiSelector onSelect={(emoji) =>  setInputValue((prev) =>prev? prev + emoji: emoji)}
                    />

                    <TextField
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder='Enter message'
                        disabled={!userData || isLoading}
                        sx={{
                            width: '90%',
                            border: 'none',
                            '& input': {
                                // bgcolor: '#0003',
                            },
                            '& fieldset': {
                                border: 'none',
                                borderRadius: {xs:'6px', md: '9px'},
                                borderColor: 'rgba(255, 255, 255, 0.20) !important',
                            },
                        }}
                    />
                    </Box>

                    {/* <Tooltip title={t('shared.chat.isNotMember')} arrow> */}
                    <LoadingButton loading={messageSending} variant="outlined" sx={{ px: { xs: 4, md: 5 }, color: 'common.secondaryColor' }} type='submit' onClick={onSubmit}
                        disabled={!inputValue || isNotMember}>
                        Send
                    </LoadingButton>
                    {/* </Tooltip> */}

                </Box>
            </Box>

        </Container>
    )
}

export default ChatTab