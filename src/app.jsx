/* eslint-disable perfectionist/sort-imports */
import "react-datepicker/dist/react-datepicker.css";
import "src/global.css";

// i18n
import "src/locales/i18n";

// ----------------------------------------------------------------------

import Router from "src/routes/sections";

import ThemeProvider from "src/theme";

import { LocalizationProvider } from "src/locales";

import { useScrollToTop } from "src/hooks/use-scroll-to-top";

import { MotionLazy } from "src/components/animate/motion-lazy";
import ProgressBar from "src/components/progress-bar";
import { SettingsDrawer, SettingsProvider } from "src/components/settings";
import SnackbarProvider from "src/components/snackbar/snackbar-provider";

import { QueryClientProvider } from "@tanstack/react-query";
import Cookies from "js-cookie";
import { useSnackbar } from "notistack";
import { useEffect } from "react";
import { io } from "socket.io-client";
import { AuthProvider } from "src/auth/context/jwt";
// import { CrmColorProvider } from "src/contexts/crm-color-context";
import HttpHelpers from "./services/helpers";
import { queryClient } from "./utils/react-query";

HttpHelpers.setBaseUrl(import.meta.env.VITE_API_URL);

// ----------------------------------------------------------------------

export default function App() {

  useScrollToTop();
  const access_token = Cookies.get("access_token");

      const { enqueueSnackbar } = useSnackbar();
  
  // Global scrollbar auto-hide handler for native scrollbars
  useEffect(() => {
    const scrollTimeouts = new Map();
    const scrollableElements = new Set();
    
    // Function to check if element is scrollable
    const isScrollable = (element) => {
      if (!element || element === document.body || element === document.documentElement) {
        return false;
      }
      
      // Skip SimpleBar elements
      if (element.closest('.simplebar-wrapper')) {
        return false;
      }
      
      const style = window.getComputedStyle(element);
      const hasOverflow = 
        style.overflow === 'auto' || 
        style.overflow === 'scroll' || 
        style.overflowY === 'auto' || 
        style.overflowY === 'scroll' ||
        style.overflowX === 'auto' || 
        style.overflowX === 'scroll';
      
      if (!hasOverflow) return false;
      
      const canScrollVertically = element.scrollHeight > element.clientHeight;
      const canScrollHorizontally = element.scrollWidth > element.clientWidth;
      
      // Add classes to help CSS differentiate
      if (canScrollVertically) {
        element.classList.add('has-vertical-scroll');
      }
      if (canScrollHorizontally) {
        element.classList.add('has-horizontal-scroll');
      }
      
      return canScrollVertically || canScrollHorizontally;
    };
    
    // Handle scroll to show vertical scrollbar only when scrolling
    const handleElementScroll = (element) => {
      const canScrollVertically = element.scrollHeight > element.clientHeight;
      
      // Only add is-scrolling class if element can scroll vertically
      if (canScrollVertically) {
        element.classList.add('is-scrolling');
        
        // Clear existing timeout
        if (scrollTimeouts.has(element)) {
          clearTimeout(scrollTimeouts.get(element));
        }
        
        // Remove class after scrolling stops (hide vertical scrollbar)
        const timeout = setTimeout(() => {
          element.classList.remove('is-scrolling');
          scrollTimeouts.delete(element);
        }, 300);
        
        scrollTimeouts.set(element, timeout);
      }
    };
    
    // Function to find and attach listeners to scrollable elements
    const attachScrollListeners = () => {
      // Find all elements with overflow
      const allElements = document.querySelectorAll('*');
      
      allElements.forEach((element) => {
        if (scrollableElements.has(element)) return;
        
        if (isScrollable(element)) {
          scrollableElements.add(element);
          
          // Attach scroll and wheel handlers to show vertical scrollbar when scrolling
          const scrollHandler = () => {
            handleElementScroll(element);
          };
          const wheelHandler = () => {
            handleElementScroll(element);
          };
          
          element.addEventListener('scroll', scrollHandler, { passive: true });
          element.addEventListener('wheel', wheelHandler, { passive: true });
          
          // Store handlers for cleanup
          element._scrollHandler = scrollHandler;
          element._wheelHandler = wheelHandler;
        }
      });
    };
    
    // Initial attachment with delay to ensure DOM is ready
    // Also run after a longer delay to catch dynamically loaded content
    setTimeout(() => {
      attachScrollListeners();
    }, 100);
    
    setTimeout(() => {
      attachScrollListeners();
    }, 500);
    
    setTimeout(() => {
      attachScrollListeners();
    }, 1000);
    
    // Watch for new elements being added
    const observer = new MutationObserver(() => {
      attachScrollListeners();
    });
    
    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });
    
    return () => {
      observer.disconnect();
      scrollableElements.forEach((element) => {
        if (element._scrollHandler) {
          element.removeEventListener('scroll', element._scrollHandler);
        }
        if (element._wheelHandler) {
          element.removeEventListener('wheel', element._wheelHandler);
        }
        delete element._scrollHandler;
        delete element._wheelHandler;
      });
      scrollTimeouts.forEach(timeout => clearTimeout(timeout));
      scrollTimeouts.clear();
      scrollableElements.clear();
    };
  }, []);
  
  useEffect(() => {
    if (!access_token) return;

    const socket = io(import.meta.env.VITE_API_URL, {
      path: "/crmws/socket.io/",
      transports: ["websocket"],
      auth: {
        token: access_token ?? 'zzz',
      },
    });
    window.crmSocket = socket; // Global for CRM

    socket.on("connect", () => {
      console.log("Connected to notifications Socket");
    });

    socket.on("notification", (newNotification) => {
      console.log("Received notification:", newNotification);

      const notificationSound = new Audio("/assets/sounds/notification-sound.wav");
      notificationSound.play().catch(() => {
        // Browsers may block autoplay until the user has interacted with the page
      });

      queryClient.invalidateQueries({ queryKey: ['list-notifications'] })
      enqueueSnackbar(newNotification?.message, { variant: "info" });
    });

    socket.on("connect_error", (err) => {
      console.error("Socket connection error:", err.message);
    });

    socket.on("disconnect", () => {
      console.log("Socket connection closed");
    });

    // TEMP: poll test notification API every minute while testing sound/push
    // const sendTestNotification = () => {
    //   HttpHelpers.authenticatedAxios
    //     .post("notifications/send_test_notification/", {
    //       title: "Hello from QA",
    //       message: "Testing push on my device",
    //     })
    //     .then((res) => {
    //       const notificationSound = new Audio("/assets/sounds/notification-sound.wav");
    //       notificationSound.play().catch(() => {
    //         // Browsers may block autoplay until the user has interacted with the page
    //       });
    //       console.log("Test notification sent:", res.data)
    //     } )
    //     .catch((err) => console.error("Test notification failed:", err));
    // };

    // sendTestNotification();
    // const testNotificationInterval = setInterval(sendTestNotification, 6000); // every minute

    return () => {
      // clearInterval(testNotificationInterval);
      socket.disconnect();
    };


  }, [access_token]);



  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <LocalizationProvider>
          <SettingsProvider
            defaultSettings={{
              themeMode: "light", // 'light' | 'dark'
              themeDirection: "ltr", //  'rtl' | 'ltr'
              themeContrast: "default", // 'default' | 'bold'
              themeLayout: "vertical", // 'vertical' | 'horizontal' | 'mini'
              themeColorPresets: "default", // 'default' | 'cyan' | 'purple' | 'blue' | 'orange' | 'red'
              themeStretch: false,
            }}
          >
            {/* <CrmColorProvider> */}
              <ThemeProvider>
                <MotionLazy>
                  <SnackbarProvider>
                    <SettingsDrawer />
                    <ProgressBar />
                    <Router />
                  </SnackbarProvider>
                </MotionLazy>
              </ThemeProvider>
            {/* </CrmColorProvider> */}
          </SettingsProvider>
        </LocalizationProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}
