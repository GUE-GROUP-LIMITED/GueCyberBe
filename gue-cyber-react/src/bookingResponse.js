export function bookingConfirmation(data, error) {
  if (error || data?.error || data?.ok !== true || (data.mailSent !== true && data.persisted !== true)) {
    throw new Error("We could not confirm your request. Please contact info@guecyber.com instead; your request may already have been received.");
  }
  if (data.mailSent !== true) {
    return "Your request was saved, but email notification is unavailable. Please contact info@guecyber.com if your enquiry is urgent.";
  }
  if (data.persisted === false) {
    return "Your request was sent by email, but could not be saved to our booking records.";
  }
  return "Thanks. Your request has been received. We will contact you shortly.";
}
