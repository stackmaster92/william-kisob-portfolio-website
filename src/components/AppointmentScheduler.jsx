import React, { useMemo, useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Globe2,
  User,
  Mail,
  Phone,
  MessageSquare,
} from "lucide-react";
import emailjs from "@emailjs/browser";
import { useLanguage } from "../i18n/LanguageContext";

// Generate 30-minute time slots: 9am to 5pm (workday hours)
const generateTimeSlots = () => {
  const slots = [];
  for (let hour = 9; hour <= 17; hour++) {
    // 9 AM to 5 PM (17:00)
    slots.push(`${hour === 12 ? 12 : hour % 12}:00 ${hour >= 12 ? 'PM' : 'AM'}`);
    if (hour < 17) {
      // Don't add :30 slot for 5 PM
      slots.push(`${hour === 12 ? 12 : hour % 12}:30 ${hour >= 12 ? 'PM' : 'AM'}`);
    }
  }
  return slots;
};

const timeSlots = generateTimeSlots();
const MEETING_LOCATION = "Randallstown, Maryland, USA";

const AppointmentScheduler = () => {
  const { t } = useLanguage();
  const locale = "en-US";
  const today = useMemo(() => {
    const date = new Date();
    // If today is a weekend, move to next Monday
    const day = date.getDay();
    if (day === 0) {
      // Sunday - move to Monday
      date.setDate(date.getDate() + 1);
    } else if (day === 6) {
      // Saturday - move to Monday
      date.setDate(date.getDate() + 2);
    }
    return date;
  }, []);
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [selectedDate, setSelectedDate] = useState(today);
  const [selectedTime, setSelectedTime] = useState("9:00 AM");
  const [step, setStep] = useState("select"); // 'select' | 'details' | 'confirmed'
  const [details, setDetails] = useState({
    fullName: "",
    email: "",
    phone: "",
    message: "",
    consent: false,
  });
  const [bookedSlots, setBookedSlots] = useState(() => {
    // Load booked slots from localStorage on component mount
    try {
      const stored = localStorage.getItem("bookedAppointments");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Helper function to create a unique key for a date+time slot
  const getSlotKey = (date, time) => {
    const dateStr = date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
    return `${dateStr}-${time}`;
  };

  // Check if a slot is booked
  const isSlotBooked = (date, time) => {
    const slotKey = getSlotKey(date, time);
    return bookedSlots.includes(slotKey);
  };

  // Save a booked slot and send confirmation emails to both organizer and client
  const saveBookedSlot = async (date, time) => {
    const slotKey = getSlotKey(date, time);
    const updated = [...bookedSlots, slotKey];
    setBookedSlots(updated);
    localStorage.setItem("bookedAppointments", JSON.stringify(updated));

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    if (!serviceId || !templateId || !publicKey) {
      console.error("Appointment email is not configured. Set the EmailJS environment variables.");
      return;
    }
    const organizerEmail = "William.techlogic@gmail.com";

    const formattedDate = date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });

    // 1) Email to organizer
    try {
      const organizerParams = {
        // appears as sender
        name: "William Kisob",
        email: organizerEmail,
        // recipient – EmailJS template MUST use {{to_email}} in the “To Email” field
        to_email: organizerEmail,
        message:
          `New Appointment Booking Notification\n\n` +
          `Client Details:\n` +
          `- Name: ${details.fullName}\n` +
          `- Email: ${details.email}\n` +
          `- Phone: ${details.phone || "N/A"}\n\n` +
          `Appointment Details:\n` +
          `- Date: ${formattedDate}\n` +
          `- Time: ${time}\n` +
          `- Duration: 30 minutes\n` +
          `- Timezone: ${timezoneLabel}\n` +
          `- Location: ${MEETING_LOCATION}\n\n` +
          `Client Message:\n${details.message || "No message provided"}\n\n` +
          `Please add this appointment to your calendar.`,
      };

      await emailjs.send(serviceId, templateId, organizerParams, publicKey);
    } catch (error) {
      console.error("Failed to send appointment email to organizer:", error);
    }

    // 2) Email to client
    try {
      const clientParams = {
        name: details.fullName || "Client",
        email: details.email,
        to_email: details.email,
        message:
          `Appointment Confirmation\n\n` +
          `Dear ${details.fullName || "Client"},\n\n` +
          `Your appointment has been successfully scheduled.\n\n` +
          `Appointment Details:\n` +
          `- Date: ${formattedDate}\n` +
          `- Time: ${time}\n` +
          `- Duration: 30 minutes\n` +
          `- Timezone: ${timezoneLabel}\n` +
          `- Location: ${MEETING_LOCATION}\n\n` +
          `Organizer:\n` +
          `- Name: William Kisob\n` +
          `- Email: ${organizerEmail}\n\n` +
          `If you have any questions, feel free to reply to this email.\n\n` +
          `Best regards,\nWilliam Kisob`,
      };

      await emailjs.send(serviceId, templateId, clientParams, publicKey);
    } catch (error) {
      console.error("Failed to send appointment confirmation email to client:", error);
    }
  };

  const monthLabel = useMemo(() => {
    return new Date(currentYear, currentMonth, 1).toLocaleDateString(locale, {
      month: "long",
      year: "numeric",
    });
  }, [currentMonth, currentYear, locale]);

  const daysInMonth = useMemo(() => {
    const days = [];
    const firstDay = new Date(currentYear, currentMonth, 1);
    const lastDay = new Date(currentYear, currentMonth + 1, 0);
    const firstWeekday = firstDay.getDay(); // 0 = Sunday

    // Leading empty slots
    for (let i = 0; i < firstWeekday; i++) {
      days.push(null);
    }

    for (let d = 1; d <= lastDay.getDate(); d++) {
      days.push(new Date(currentYear, currentMonth, d));
    }

    return days;
  }, [currentMonth, currentYear]);

  const handleMonthChange = (direction) => {
    setCurrentMonth((prev) => {
      const next = prev + direction;
      if (next < 0) {
        setCurrentYear((y) => y - 1);
        return 11;
      }
      if (next > 11) {
        setCurrentYear((y) => y + 1);
        return 0;
      }
      return next;
    });
  };

  const isSameDay = (a, b) =>
    a &&
    b &&
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();

  // Eastern Time — Randallstown, Maryland
  const timezoneLabel = useMemo(() => {
    try {
      const easternFormatter = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/New_York",
        timeZoneName: "long",
      });
      
      const easternString = easternFormatter.formatToParts(new Date()).find(part => part.type === "timeZoneName")?.value || "";
      
      const now = new Date();
      const easternTime = new Date(now.toLocaleString("en-US", { timeZone: "America/New_York" }));
      const utcTime = new Date(now.toLocaleString("en-US", { timeZone: "UTC" }));
      
      const offsetMs = easternTime.getTime() - utcTime.getTime();
      const offsetMinutes = Math.round(offsetMs / (1000 * 60));
      const offsetHours = Math.floor(Math.abs(offsetMinutes) / 60);
      const offsetMins = Math.abs(offsetMinutes) % 60;
      const sign = offsetMinutes >= 0 ? "+" : "-";
      
      return `GMT${sign}${offsetHours.toString().padStart(2, "0")}:${offsetMins.toString().padStart(2, "0")} ${easternString || "America/New_York"}`;
    } catch {
      return "GMT-05:00 America/New_York";
    }
  }, []);

  // Generate Google Calendar URL
  const generateGoogleCalendarLink = () => {
    // Parse the selected time (e.g., "10:00 AM" or "2:00 PM")
    const timeMatch = selectedTime.match(/(\d+):(\d+)\s*(AM|PM)/i);
    if (!timeMatch) return null;

    let hours = parseInt(timeMatch[1], 10);
    const minutes = parseInt(timeMatch[2], 10);
    const period = timeMatch[3].toUpperCase();

    // Convert to 24-hour format
    if (period === "PM" && hours !== 12) hours += 12;
    if (period === "AM" && hours === 12) hours = 0;

    // Create date object with selected date and time in local timezone
    const startDate = new Date(selectedDate);
    startDate.setHours(hours, minutes, 0, 0);

    // End date is 30 minutes later
    const endDate = new Date(startDate);
    endDate.setMinutes(endDate.getMinutes() + 30);

    // Format dates for Google Calendar (YYYYMMDDTHHMMSSZ in UTC)
    // getUTC* methods automatically convert local time to UTC
    const formatGoogleDate = (date) => {
      const year = date.getUTCFullYear();
      const month = String(date.getUTCMonth() + 1).padStart(2, "0");
      const day = String(date.getUTCDate()).padStart(2, "0");
      const hour = String(date.getUTCHours()).padStart(2, "0");
      const minute = String(date.getUTCMinutes()).padStart(2, "0");
      const second = String(date.getUTCSeconds()).padStart(2, "0");
      return `${year}${month}${day}T${hour}${minute}${second}Z`;
    };

    const startStr = formatGoogleDate(startDate);
    const endStr = formatGoogleDate(endDate);

    // Build Google Calendar URL
    const clientName = details.fullName || "Client";
    const eventTitle = encodeURIComponent(`Appointment: ${clientName} with William Kisob`);
    const organizerEmail = "William.techlogic@gmail.com";
    const organizerName = "William Kisob";
    
    const eventDetails = encodeURIComponent(
      `30-minute strategy & architecture review session.\n\n` +
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
      `ORGANIZER:\n` +
      `${organizerName}\n` +
      `Email: ${organizerEmail}\n\n` +
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
      `CLIENT DETAILS:\n` +
      `Name: ${details.fullName}\n` +
      `Email: ${details.email}\n` +
      `Phone: ${details.phone || "N/A"}\n\n` +
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
      `APPOINTMENT DETAILS:\n` +
      `Date: ${selectedDate.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
      })}\n` +
      `Time: ${selectedTime}\n` +
      `Duration: 30 minutes\n` +
      `Timezone: ${timezoneLabel}\n` +
      `Location: ${MEETING_LOCATION}\n\n` +
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
      `CLIENT MESSAGE:\n${details.message || "No message provided"}`
    );
    const eventLocation = encodeURIComponent(MEETING_LOCATION);
    
    // Always include organizer email and client email as attendees
    const clientEmail = details.email ? encodeURIComponent(details.email) : "";
    const organizerParam = `&add=${encodeURIComponent(organizerEmail)}`;
    const clientParam = clientEmail ? `&add=${clientEmail}` : "";
    const addParam = `${organizerParam}${clientParam}`;

    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${eventTitle}&dates=${startStr}/${endStr}&details=${eventDetails}&location=${eventLocation}${addParam}`;
  };


  const handleConfirmAppointment = () => {
    // Basic validation for required fields
    if (!details.fullName || !details.email || !details.message) {
      alert("Please fill in your full name, email, and message before scheduling.");
      return;
    }

    // Check if the selected slot is already booked
    if (isSlotBooked(selectedDate, selectedTime)) {
      alert("This time slot is already booked. Please select a different time.");
      return;
    }

    // Save the booked slot
    saveBookedSlot(selectedDate, selectedTime);

    // Move to confirmation step; calendar links are available via buttons
    setStep("confirmed");
  };

  return (
    <section
      className="mt-16 bg-white rounded-3xl border border-[#e0dfdc] shadow-sm p-6 sm:p-10"
      id="Appointment"
    >
      <div className="flex flex-col gap-8 lg:flex-row min-h-[460px]">
        {/* Left: Summary */}
        <div className="lg:w-1/3 border-b lg:border-b-0 lg:border-r border-[#e0dfdc] pr-0 lg:pr-8 pb-6 lg:pb-0">
          <h3 className="text-2xl md:text-3xl font-semibold text-[#191919] mb-2">
            {t("appointmentTitle")}
          </h3>
          <p className="text-sm text-[#666666] mb-6 pt-[10px]">
            {t("appointmentBody")}
          </p>

          <div className="space-y-4 text-sm">
            <div>
              <span className="block text-xs uppercase tracking-wide text-gray-500">
                {t("session")}
              </span>
              <p className="mt-1 text-[#191919] font-medium">
                {t("sessionValue")}
              </p>
            </div>
            <div>
              <span className="block text-xs uppercase tracking-wide text-gray-500">
                {t("selectedTime")}
              </span>
              <p className="mt-1 text-[#191919] font-medium flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#0a66c2]" />
                {selectedTime} {t("onDate")}{" "}
                {selectedDate.toLocaleDateString(locale, {
                  weekday: "short",
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </p>
            </div>
            <div>
              <span className="block text-xs uppercase tracking-wide text-gray-500">
                Time zone
              </span>
              <p className="mt-1 text-[#191919] font-medium flex items-center gap-2">
                <Globe2 className="w-4 h-4 text-[#0a66c2]" />
                {timezoneLabel}
              </p>
            </div>
          </div>
        </div>

        {/* Right: Date & time picker OR confirmation */}
        <div className="lg:w-2/3 pl-0 lg:pl-8 flex">
          {step === "select" ? (
            <div className="flex flex-col gap-6 w-full min-h-[360px]">
              {/* Month nav */}
              <div className="flex items-center justify-end">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleMonthChange(-1)}
                    className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#e0dfdc] bg-white text-[#666666] hover:bg-[#e7f3ff] hover:text-[#0a66c2] transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-sm font-medium text-[#191919] min-w-[140px] text-center">
                    {monthLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleMonthChange(1)}
                    className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#e0dfdc] bg-white text-[#666666] hover:bg-[#e7f3ff] hover:text-[#0a66c2] transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Calendar and Time Slots */}
              <div className="grid grid-cols-[auto,auto] gap-6 items-start">
                {/* Calendar */}
                <div className="flex flex-col w-full">
                  <div className="mb-4">
                    <div className="flex flex-col">
                      <span className="text-xs uppercase tracking-wide text-gray-500">
                        {t("selectDate")}
                      </span>
                      <span className="text-sm text-[#666666] mt-0.5">
                        {t("chooseSlot")}
                      </span>
                    </div>
                  </div>
                  <div className="mb-4">
                    <div className="grid grid-cols-7 text-center text-[11px] uppercase tracking-wide text-gray-500 gap-1">
                      {Array.from({ length: 7 }, (_, i) =>
                        new Date(2026, 0, 4 + i).toLocaleDateString(locale, { weekday: "short" })
                      ).map((d) => (
                        <span key={d}>{d}</span>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-7 gap-1.5">
                    {daysInMonth.map((date, index) => {
                      if (!date) {
                        return <div key={`empty-${index}`} />;
                      }

                      // Disable past dates and weekends (Saturday = 6, Sunday = 0)
                      const isPast = date < new Date(today.getFullYear(), today.getMonth(), today.getDate());
                      const isWeekend = date.getDay() === 0 || date.getDay() === 6; // Sunday or Saturday
                      const disabled = isPast || isWeekend;
                      const selected = isSameDay(date, selectedDate);

                      return (
                        <button
                          key={date.toISOString()}
                          type="button"
                          disabled={disabled}
                          onClick={() => setSelectedDate(date)}
                          className={[
                            "w-9 h-9 rounded-full text-sm flex items-center justify-center transition-all",
                            disabled
                              ? "text-[#666666] cursor-not-allowed bg-[#f3f2ef]"
                              : selected
                              ? "bg-[#0a66c2] text-white"
                              : "bg-white text-[#191919] border border-[#e0dfdc] hover:bg-[#e7f3ff] hover:text-[#0a66c2]",
                          ].join(" ")}
                        >
                          {date.getDate()}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Time slots */}
                <div className="flex flex-col w-full">
                  <div className="mb-4 -mt-[5px]">
                    <span className="text-xs uppercase tracking-wide text-gray-500">
                      {t("timeToronto")}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[300px] overflow-y-auto custom-scrollbar pr-2">
                  {timeSlots.map((slot) => {
                    const selected = slot === selectedTime;
                    const booked = isSlotBooked(selectedDate, slot);
                    return (
                      <button
                        key={slot}
                        type="button"
                        disabled={booked}
                        onClick={() => !booked && setSelectedTime(slot)}
                        className={[
                          "px-4 py-2 rounded-xl border text-sm font-medium flex items-center justify-center gap-2 transition-all",
                          booked
                            ? "bg-[#f3f2ef] text-[#666666] border-[#e0dfdc] cursor-not-allowed opacity-60"
                            : selected
                            ? "bg-[#0a66c2] text-white border-[#0a66c2]"
                            : "bg-white text-[#191919] border border-[#e0dfdc] hover:bg-[#e7f3ff] hover:border-[#0a66c2]",
                        ].join(" ")}
                        title={booked ? "This time slot is already booked" : ""}
                      >
                        <Clock className="w-4 h-4" />
                        {slot}
                        {booked && <span className="text-[10px] ml-1">{t("booked")}</span>}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setStep("details")}
                  className="mt-4 inline-flex items-center justify-center px-4 py-3 rounded-xl bg-[#0a66c2] text-white hover:bg-[#004182] text-sm font-semibold shadow-sm hover:scale-[1.01] active:scale-[0.99] transition-all"
                >
                  {t("continue")}
                </button>
              </div>
            </div>
            </div>
          ) : step === "details" ? (
            <div className="flex flex-col gap-6 w-full min-h-[360px]">
              <div className="flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-xs uppercase tracking-wide text-gray-500">
                    {t("enterDetails")}
                  </span>
                  <span className="text-sm text-[#666666]">
                    {t("enterDetailsHint")}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setStep("select")}
                  className="text-sm text-[#666666] hover:text-[#0a66c2] transition-colors"
                >
                  ← {t("back")}
                </button>
              </div>

              <div className="space-y-4">
                <div className="relative">
                  <User className="absolute left-3 top-3 w-4 h-4 text-[#666666]" />
                  <input
                    type="text"
                    value={details.fullName}
                    onChange={(e) =>
                      setDetails((prev) => ({ ...prev, fullName: e.target.value }))
                    }
                    placeholder={t("fullName")}
                    className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-white border border-[#e0dfdc] text-sm text-[#191919] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#0a66c2]/30"
                  />
                </div>

                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-4 h-4 text-[#666666]" />
                  <input
                    type="email"
                    value={details.email}
                    onChange={(e) =>
                      setDetails((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder={t("emailRequired")}
                    className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-white border border-[#e0dfdc] text-sm text-[#191919] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#0a66c2]/30"
                  />
                </div>

                <div className="relative">
                  <Phone className="absolute left-3 top-3 w-4 h-4 text-[#666666]" />
                  <input
                    type="tel"
                    value={details.phone}
                    onChange={(e) =>
                      setDetails((prev) => ({ ...prev, phone: e.target.value }))
                    }
                    placeholder={t("phoneOptional")}
                    className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-white border border-[#e0dfdc] text-sm text-[#191919] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#0a66c2]/30"
                  />
                </div>

                <div className="relative">
                  <MessageSquare className="absolute left-3 top-3 w-4 h-4 text-[#666666]" />
                  <textarea
                    rows={4}
                    value={details.message}
                    onChange={(e) =>
                      setDetails((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder={t("meetingAbout")}
                    className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-white border border-[#e0dfdc] text-sm text-[#191919] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#0a66c2]/30 resize-none"
                  />
                </div>

                <label className="flex items-start gap-2 text-[11px] text-[#666666]">
                  <input
                    type="checkbox"
                    className="mt-[3px] h-3 w-3 rounded border border-[#e0dfdc] bg-white"
                    checked={details.consent}
                    onChange={(e) =>
                      setDetails((prev) => ({ ...prev, consent: e.target.checked }))
                    }
                  />
                  <span>
                    {t("consent")}
                  </span>
                </label>
              </div>

              <button
                type="button"
                onClick={handleConfirmAppointment}
                className="mt-2 inline-flex items-center justify-center px-4 py-3 rounded-xl bg-[#0a66c2] text-white hover:bg-[#004182] text-sm font-semibold shadow-sm hover:scale-[1.01] active:scale-[0.99] transition-all"
              >
                {t("scheduleMeeting")}
              </button>

              <p className="text-[11px] text-gray-500 leading-snug mt-1">
                {t("calendarHint")}
              </p>
            </div>
          ) : (
            <div className="flex flex-col items-center text-center gap-8 w-full min-h-[360px]">
              <div className="flex flex-col items-center gap-3">
                <div className="w-14 h-14 rounded-full bg-[#e7f3ff] flex items-center justify-center">
                  <Clock className="w-7 h-7 text-[#0a66c2]" />
                </div>
                <h4 className="text-xl md:text-2xl font-semibold text-[#191919]">
                  {t("meetingScheduled")}
                </h4>
                <p className="text-sm text-[#666666] max-w-xl">
                  {t("meetingThanks")}
                </p>
              </div>

              <div className="w-full max-w-xl bg-[#f3f2ef] border border-[#e0dfdc] rounded-2xl px-6 py-5 text-left space-y-2 text-sm text-[#191919]">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#0a66c2]" />
                  <span>{t("sessionValue")}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#0a66c2]" />
                  <span>
                    {selectedTime} –{" "}
                    {selectedDate.toLocaleTimeString(locale, {
                      hour: "numeric",
                      minute: "2-digit",
                    })}{" "}
                    ,{" "}
                    {selectedDate.toLocaleDateString(locale, {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe2 className="w-4 h-4 text-[#0a66c2]" />
                  <span>{MEETING_LOCATION}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe2 className="w-4 h-4 text-[#0a66c2]" />
                  <span>{timezoneLabel}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  const link = generateGoogleCalendarLink();
                  if (link) {
                    window.open(link, "_blank");
                    // Reset back to first step after opening Google Calendar
                    setStep("select");
                    // Reset form details
                    setDetails({
                      fullName: "",
                      email: "",
                      phone: "",
                      message: "",
                      consent: false,
                    });
                  }
                }}
                className="px-6 py-3 rounded-xl bg-[#0a66c2] text-white hover:bg-[#004182] text-sm font-semibold shadow-sm hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                {t("addCalendar")}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AppointmentScheduler;

