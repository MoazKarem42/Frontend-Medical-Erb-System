// import { m } from 'framer-motion';
// import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

// import Badge from '@mui/material/Badge';
// import Box from '@mui/material/Box';
// import Button from '@mui/material/Button';
// import CircularProgress from '@mui/material/CircularProgress';
// import Divider from '@mui/material/Divider';
// import IconButton from '@mui/material/IconButton';
// import MenuItem from '@mui/material/MenuItem';
// import Stack from '@mui/material/Stack';
// import { alpha } from '@mui/material/styles';
// import Typography from '@mui/material/Typography';

// import { queryClient } from '@/utils/react-query';
// import dayjs from 'dayjs';
// import { varHover } from 'src/components/animate';
// import CustomPopover, { usePopover } from 'src/components/custom-popover';
// import Iconify from 'src/components/iconify';
// import { useSnackbar } from 'src/components/snackbar';
// import SystemApiEndpoints from 'src/services/system/api';
// import { useGetNotificationsInfinite } from 'src/services/system/queries';

// import { Tooltip } from '@mui/material';
// import relativeTime from 'dayjs/plugin/relativeTime';
// import { useTranslate } from '@/locales';
// dayjs.extend(relativeTime);

// // ----------------------------------------------------------------------

// export default function NotificationPopover() {
//   const { enqueueSnackbar } = useSnackbar();
//   const { t } = useTranslate();
//   const popover = usePopover();
//   const scrollContainerRef = useRef(null);
//   const [markingRead, setMarkingRead] = useState(false);
//   const [markingAllRead, setMarkingAllRead] = useState(false);

//   // Memoize enabled to prevent unnecessary re-renders
//   const isEnabled = useMemo(() => Boolean(popover.open), [popover.open]);

//   const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } =
//     useGetNotificationsInfinite(isEnabled, 5);

//   // Flatten all pages into a single array
//   const notifications = data?.pages?.flatMap((page) => page?.results || []) || [];

//   // Count unread notifications
//   const unreadCount = notifications.filter((notif) => !notif.is_read).length;

//   // Debug logging
//   useEffect(() => {
//     if (popover.open) {
//       console.log('NotificationPopover Debug:', {
//         hasNextPage,
//         isFetchingNextPage,
//         isLoading,
//         notificationsCount: notifications.length,
//         pagesCount: data?.pages?.length,
//         lastPage: data?.pages?.[data.pages.length - 1],
//       });
//     }
//   }, [popover.open, hasNextPage, isFetchingNextPage, isLoading, notifications.length, data]);

//   // Ref for the sentinel element
//   const sentinelRef = useRef(null);

//   // Infinite scroll handler using both IntersectionObserver and scroll event listener
//   useEffect(() => {
//     if (!hasNextPage || !popover.open || isLoading) {
//       return;
//     }

//     const sentinel = sentinelRef.current;
//     if (!sentinel) return;

//     const container = scrollContainerRef.current;
//     if (!container) return;

//     let observer = null;
//     let scrollHandler = null;
//     let isFetching = false;

//     const triggerFetch = () => {
//       if (hasNextPage && !isFetchingNextPage && !isFetching) {
//         isFetching = true;
//         console.log('Triggering fetchNextPage', {
//           hasNextPage,
//           isFetchingNextPage,
//           notificationsCount: notifications.length,
//         });
//         fetchNextPage().finally(() => {
//           isFetching = false;
//         });
//       }
//     };

//     // Method 1: IntersectionObserver (primary method)
//     const setupIntersectionObserver = () => {
//       try {
//         // Use container as root since it's the scrollable element
//         observer = new IntersectionObserver(
//           (entries) => {
//             entries.forEach((entry) => {
//               if (entry.isIntersecting) {
//                 triggerFetch();
//               }
//             });
//           },
//           {
//             root: container,
//             rootMargin: '100px', // Trigger 100px before reaching bottom
//             threshold: [0, 0.1, 0.5, 1],
//           }
//         );

//         observer.observe(sentinel);
//         console.log('IntersectionObserver set up');
//       } catch (error) {
//         console.warn('Failed to set up IntersectionObserver:', error);
//       }
//     };

//     // Method 2: Scroll event listener (reliable fallback)
//     const setupScrollListener = () => {
//       scrollHandler = () => {
//         const { scrollTop, scrollHeight, clientHeight } = container;
//         const distanceFromBottom = scrollHeight - scrollTop - clientHeight;

//         // Trigger when within 150px of bottom
//         if (distanceFromBottom < 150 && hasNextPage && !isFetchingNextPage && !isFetching) {
//           triggerFetch();
//         }
//       };

//       container.addEventListener('scroll', scrollHandler, { passive: true });
//       console.log('Scroll listener set up');
//     };

//     // Set up both methods for maximum reliability
//     setupIntersectionObserver();
//     setupScrollListener();

//     return () => {
//       if (observer) {
//         observer.disconnect();
//       }
//       if (scrollHandler && container) {
//         container.removeEventListener('scroll', scrollHandler);
//       }
//     };
//   }, [
//     fetchNextPage,
//     hasNextPage,
//     isFetchingNextPage,
//     popover.open,
//     isLoading,
//     notifications.length,
//   ]);

//   const handleMarkAsRead = useCallback(
//     async (notificationId, event) => {
//       // Prevent event bubbling
//       if (event) {
//         event.stopPropagation();
//         event.preventDefault();
//       }

//       // Check if notification is already read
//       const notification = notifications.find((notif) => notif.id === notificationId);
//       if (notification?.is_read) {
//         return; // Don't call API if already read
//       }

//       if (markingRead) return;

//       setMarkingRead(true);
//       try {
//         await SystemApiEndpoints.markNotificationRead({ notif_id: notificationId });

//         // Update the notification in the cache
//         queryClient.setQueryData(['notifications-infinite', 5], (oldData) => {
//           if (!oldData) return oldData;

//           return {
//             ...oldData,
//             pages: oldData.pages.map((page) => ({
//               ...page,
//               results: page.results.map((notif) =>
//                 notif.id === notificationId ? { ...notif, is_read: true } : notif
//               ),
//             })),
//           };
//         });

//         enqueueSnackbar('Notification marked as read', { variant: 'success' });
//       } catch (error) {
//         console.error('Error marking notification as read:', error);
//         enqueueSnackbar('Failed to mark notification as read', { variant: 'error' });
//       } finally {
//         setMarkingRead(false);
//       }
//     },
//     [markingRead, queryClient, enqueueSnackbar, notifications]
//   );

//   const handleMarkAllAsRead = useCallback(async () => {
//     if (markingAllRead) return;

//     setMarkingAllRead(true);
//     try {
//       await SystemApiEndpoints.markAllNotificationsRead();

//       // Update all notifications in the cache
//       queryClient.setQueryData(['notifications-infinite', 5], (oldData) => {
//         if (!oldData) return oldData;

//         return {
//           ...oldData,
//           pages: oldData.pages.map((page) => ({
//             ...page,
//             results: page.results.map((notif) => ({ ...notif, is_read: true })),
//           })),
//         };
//       });

//       enqueueSnackbar('All notifications marked as read', { variant: 'success' });
//     } catch (error) {
//       console.error('Error marking all notifications as read:', error);
//       enqueueSnackbar('Failed to mark all notifications as read', { variant: 'error' });
//     } finally {
//       setMarkingAllRead(false);
//     }
//   }, [markingAllRead, queryClient, enqueueSnackbar]);

//   return (
//     <>
//       <IconButton
//         component={m.button}
//         whileTap="tap"
//         whileHover="hover"
//         variants={varHover(1.05)}
//         onClick={popover.onOpen}
//         sx={{
//           width: 40,
//           height: 40,
//           background: (theme) => alpha(theme.palette.grey[500], 0.08),
//           ...(popover.open && {
//             background: (theme) =>
//               `linear-gradient(135deg, ${theme.palette.primary.light} 0%, ${theme.palette.primary.main} 100%)`,
//           }),
//         }}
//       >
//         <Badge badgeContent={unreadCount} color="error">
//           <Iconify icon="eva:bell-outline" width={24} height={24} />
//         </Badge>
//       </IconButton>

//       <CustomPopover open={popover.open} onClose={popover.onClose} sx={{ width: 380, p: 0 }}>
//         <Box sx={{ p: 2, pb: 1.5 }}>
//           <Stack direction="row" justifyContent="space-between" alignItems="center">
//             <Typography variant="h6">{t('common.notifications')}</Typography>
//             {unreadCount > 0 && (
//               <Button
//                 size="small"
//                 onClick={handleMarkAllAsRead}
//                 disabled={markingAllRead}
//                 sx={{ minWidth: 'auto', px: 1.5 }}
//               >
//                 {markingAllRead ? (
//                   <CircularProgress size={16} />
//                 ) : (
//                   <Typography variant="caption">{t('common.mark_all_read')}</Typography>
//                 )}
//               </Button>
//             )}
//           </Stack>
//         </Box>

//         <Divider sx={{ borderStyle: 'dashed' }} />

//         <Box>
//           <Box
//             sx={{
//               maxHeight: 400,
//               overflowY: 'auto',
//             }}
//             ref={scrollContainerRef}
//           >
//             {isLoading ? (
//               <Box sx={{ p: 2, textAlign: 'center' }}>
//                 <CircularProgress size={24} />
//               </Box>
//             ) : notifications.length === 0 ? (
//               <Box sx={{ p: 3, textAlign: 'center' }}>
//                 <Typography variant="body2" color="text.secondary">
//                   No notifications
//                 </Typography>
//               </Box>
//             ) : (
//               <Stack
//                 sx={{
//                   p: 1,
//                 }}
//               >
//                 {notifications.map((notification) => (
//                   <MenuItem
//                     key={notification.id}
//                     sx={{
//                       py: 1.5,
//                       px: 2,
//                       borderRadius: 1,
//                       mb: 0.5,
//                       backgroundColor: notification.is_read
//                         ? 'transparent'
//                         : (theme) => alpha(theme.palette.primary.main, 0.08),
//                       '&:hover': {
//                         backgroundColor: (theme) =>
//                           notification.is_read
//                             ? alpha(theme.palette.grey[500], 0.08)
//                             : alpha(theme.palette.primary.main, 0.12),
//                       },
//                       cursor: 'default',
//                       flexDirection: 'column',
//                       alignItems: 'flex-start',
//                       position: 'relative',
//                       '&:not(:last-child)': {
//                         borderBottom: '1px solid',
//                         borderColor: 'divider',
//                       },
//                     }}
//                   >
//                     <Stack direction="row" justifyContent="space-between" width="100%" mb={0.5}>
//                       <Typography
//                         variant="subtitle1"
//                         sx={{
//                           fontWeight: notification.is_read ? 400 : 600,
//                           color: notification.is_read ? 'text.primary' : 'text.primary',
//                         }}
//                       >
//                         {notification.title}
//                       </Typography>
//                       {!notification.is_read && (
//                         <Box
//                           sx={{
//                             width: 8,
//                             height: 8,
//                             borderRadius: '50%',
//                             backgroundColor: 'primary.main',
//                             ml: 1,
//                           }}
//                         />
//                       )}
//                     </Stack>
//                     <Typography
//                       variant="body2"
//                       sx={{
//                         // color: notification.is_read ? "text.secondary" : "text.primary",
//                         mb: 0.5,
//                         pr: notification.is_read ? 0 : 4, // Add padding for icon
//                         whiteSpace: 'normal',
//                         overflowWrap: 'break-word',
//                         wordBreak: 'break-word',
//                       }}
//                     >
//                       {notification.message}
//                     </Typography>
//                     <Stack
//                       direction="row"
//                       justifyContent="space-between"
//                       alignItems="center"
//                       width="100%"
//                     >
//                       <Typography variant="caption" color="text.disabled">
//                         {dayjs(notification.created_at).fromNow()}
//                       </Typography>
//                       {!notification.is_read && (
//                         <Tooltip title={t('common.mark_read')} placement="top">
//                           <IconButton
//                             size="small"
//                             onClick={(e) => handleMarkAsRead(notification.id, e)}
//                             sx={{
//                               position: 'absolute',
//                               right: 8,
//                               top: '50%',
//                               transform: 'translateY(-50%)',
//                               color: 'text.secondary',
//                               '& svg': {
//                                 margin: '0 !important',
//                               },

//                               '&:hover': {
//                                 color: 'primary.main',
//                                 backgroundColor: (theme) => alpha(theme.palette.primary.main, 0.08),
//                               },
//                             }}
//                             aria-label="Mark as read"
//                           >
//                             <Iconify icon="eva:checkmark-circle-2-outline" width={20} height={20} />
//                           </IconButton>
//                         </Tooltip>
//                       )}
//                     </Stack>
//                   </MenuItem>
//                 ))}
//                 {hasNextPage && (
//                   <Box
//                     ref={sentinelRef}
//                     sx={{
//                       p: 2,
//                       textAlign: 'center',
//                       minHeight: 40,
//                       display: 'flex',
//                       alignItems: 'center',
//                       justifyContent: 'center',
//                     }}
//                     data-scroll-sentinel="true"
//                   >
//                     {isFetchingNextPage ? (
//                       <CircularProgress size={20} />
//                     ) : (
//                       <Typography
//                         variant="caption"
//                         color="text.secondary"
//                         sx={{ fontSize: '0.7rem' }}
//                       >
//                         Scroll for more
//                       </Typography>
//                     )}
//                   </Box>
//                 )}
//               </Stack>
//             )}
//           </Box>
//         </Box>
//       </CustomPopover>
//     </>
//   );
// }
