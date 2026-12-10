export const BOOKING_STATUSES = ['Pending', 'Confirmed', 'Completed', 'Cancelled'];
export const STATUS_TRANSITIONS = {
  Pending: ['Confirmed', 'Cancelled'],
  Confirmed: ['Completed', 'Cancelled', 'Pending'],
  Completed: [],
  Cancelled: []
};
export const SERVICE_CATEGORIES = ['Cleaning', 'Repairs', 'Beauty & Spa', 'Wellness', 'Home Improvement', 'Tech Support', 'Automotive', 'Other'];
export const MAX_BOOKING_DAYS_AHEAD = 60;
