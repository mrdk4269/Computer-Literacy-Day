/**
 * Generates and downloads an RFC 5545 .ics calendar file for Computer Literacy Day.
 * Uses an all-day event for 2026-12-02 since no specific start hour is published.
 */
export function downloadInvitationCalendar() {
  const icsLines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Vikash School of Business Management//Computer Literacy Day//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    'UID:computer-literacy-day-2026@vsbm.edu',
    'DTSTAMP:20261128T000000Z',
    'DTSTART;VALUE=DATE:20261202',
    'DTEND;VALUE=DATE:20261203',
    'SUMMARY:Computer Literacy Day — Vikash School of Business Management',
    'LOCATION:Galary Hall\\, Vikash School of Business Management',
    'DESCRIPTION:Vikash School of Business Management warmly welcomes you to Computer Literacy Day. Join us in celebrating technology\\, creativity and digital knowledge.',
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([icsLines.join('\r\n')], {
    type: 'text/calendar;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'computer-literacy-day-2026.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
