import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Google Analytics tracking hook
export const useAnalytics = () => {
  const location = useLocation();

  useEffect(() => {
    // Track page views on route changes
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('config', 'GA_MEASUREMENT_ID', {
        page_path: location.pathname + location.search,
      });
    }
  }, [location]);

  // Function to track custom events
  const trackEvent = (eventName: string, parameters?: Record<string, any>) => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', eventName, parameters);
    }
  };

  // Function to track conversions
  const trackConversion = (value?: number, currency = 'INR') => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'conversion', {
        send_to: 'GA_MEASUREMENT_ID',
        value: value,
        currency: currency,
      });
    }
  };

  // Function to track purchases
  const trackPurchase = (transactionId: string, value: number, items: any[]) => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'purchase', {
        transaction_id: transactionId,
        value: value,
        currency: 'INR',
        items: items,
      });
    }
  };

  return {
    trackEvent,
    trackConversion,
    trackPurchase,
  };
};

// Utility functions for common tracking events
export const trackButtonClick = (buttonName: string, location?: string) => {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', 'click', {
      event_category: 'Button',
      event_label: buttonName,
      page_location: location || window.location.href,
    });
  }
};

export const trackFormSubmit = (formName: string) => {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', 'form_submit', {
      event_category: 'Form',
      event_label: formName,
    });
  }
};

export const trackProductView = (productId: string, productName: string, price: number) => {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', 'view_item', {
      event_category: 'Product',
      event_label: productName,
      value: price,
      currency: 'INR',
      items: [{
        item_id: productId,
        item_name: productName,
        price: price,
        quantity: 1,
      }],
    });
  }
};

export const trackAddToCart = (productId: string, productName: string, price: number, quantity: number) => {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', 'add_to_cart', {
      event_category: 'E-commerce',
      event_label: productName,
      value: price * quantity,
      currency: 'INR',
      items: [{
        item_id: productId,
        item_name: productName,
        price: price,
        quantity: quantity,
      }],
    });
  }
};