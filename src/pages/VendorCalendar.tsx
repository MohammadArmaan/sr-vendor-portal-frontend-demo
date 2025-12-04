import { VendorNavbar } from "@/components/VendorNavbar";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Clock, MapPin, Plus } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

interface Event {
  id: number;
  title: string;
  client?: string;
  bookedBy?: string;
  date: string;
  time: string;
  location: string;
  type: "booked_by_me" | "booked_for_me";
  status: "upcoming" | "completed";
  notes?: string;
}

const initialEvents: Event[] = [
  {
    id: 1,
    title: "Wedding Photography",
    client: "Rahul & Priya",
    date: "2025-11-25",
    time: "10:00 AM - 8:00 PM",
    location: "Grand Hotel, Mumbai",
    type: "booked_by_me",
    status: "upcoming",
  },
  {
    id: 2,
    title: "Corporate Event",
    bookedBy: "Tech Corp Events",
    date: "2025-11-28",
    time: "2:00 PM - 6:00 PM",
    location: "Convention Center",
    type: "booked_for_me",
    status: "upcoming",
  },
  {
    id: 3,
    title: "Birthday Party",
    client: "Sharma Family",
    date: "2025-11-20",
    time: "6:00 PM - 10:00 PM",
    location: "Green Gardens",
    type: "booked_by_me",
    status: "completed",
  },
  {
    id: 4,
    title: "Product Launch",
    bookedBy: "StartUp Inc",
    date: "2025-11-22",
    time: "4:00 PM - 8:00 PM",
    location: "Tech Hub",
    type: "booked_for_me",
    status: "upcoming",
  },
  {
    id: 5,
    title: "Anniversary Shoot",
    client: "Kumar Family",
    date: "2025-11-26",
    time: "11:00 AM - 3:00 PM",
    location: "Beach Resort",
    type: "booked_by_me",
    status: "upcoming",
  },
  {
    id: 6,
    title: "Conference",
    bookedBy: "Event Planners Co",
    date: "2025-11-30",
    time: "9:00 AM - 5:00 PM",
    location: "Grand Convention Hall",
    type: "booked_for_me",
    status: "upcoming",
  },
  {
    id: 7,
    title: "Engagement Ceremony",
    client: "Patel & Singh",
    date: "2025-12-05",
    time: "5:00 PM - 10:00 PM",
    location: "Royal Gardens",
    type: "booked_by_me",
    status: "upcoming",
  },
  {
    id: 8,
    title: "Fashion Show",
    bookedBy: "Style Studio",
    date: "2025-12-10",
    time: "7:00 PM - 11:00 PM",
    location: "Fashion Arena",
    type: "booked_for_me",
    status: "upcoming",
  },
];

const VendorCalendar = () => {
  const [events, setEvents] = useState<Event[]>(initialEvents);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [noteDialogOpen, setNoteDialogOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [noteText, setNoteText] = useState("");

  // Add new event (this would be called from booking page)
  const addEvent = (event: Event) => {
    setEvents([...events, event]);
  };

  // Get events for selected date
  const getEventsForDate = (date: Date) => {
    return events.filter(
      (event) =>
        new Date(event.date).toDateString() === date.toDateString()
    );
  };

  // Add or update note for event
  const handleSaveNote = () => {
    if (selectedEvent) {
      setEvents(events.map(event => 
        event.id === selectedEvent.id 
          ? { ...event, notes: noteText }
          : event
      ));
      setNoteDialogOpen(false);
      setNoteText("");
      setSelectedEvent(null);
    }
  };

  const openNoteDialog = (event: Event) => {
    setSelectedEvent(event);
    setNoteText(event.notes || "");
    setNoteDialogOpen(true);
  };

  const selectedDateEvents = selectedDate ? getEventsForDate(selectedDate) : [];

  // Custom day content renderer to show events in cells
const customDayContent = (day: Date) => {
  const dayEvents = getEventsForDate(day);
  const isToday = day.toDateString() === new Date().toDateString();
  const isSelected = selectedDate?.toDateString() === day.toDateString();
  const hasEvents = dayEvents.length > 0;

  return (
    <div
      className={`
        relative w-full h-full 
        min-h-[70px] sm:min-h-[90px]
        p-1 sm:p-2 flex flex-col

        ${isSelected ? "bg-primary/20 border border-primary" : ""}
        ${isToday && !isSelected ? "bg-accent/30" : ""}
      `}
    >
      <div
        className={`
          text-[9px] sm:text-xs font-medium mb-1
          ${isSelected ? "text-primary font-bold" : ""}
        `}
      >
        {day.getDate()}
      </div>

      {hasEvents && (
        <div className="space-y-0.5 overflow-hidden">
          {dayEvents.slice(0, 3).map((event) => (
            <div
              key={event.id}
              className={`
                text-[7px] sm:text-[9px] px-1 py-0.5 rounded line-clamp-1
                ${event.type === "booked_by_me"
                  ? "bg-primary/20 text-primary border-l-2 border-primary"
                  : "bg-secondary/20 text-secondary border-l-2 border-secondary"
                }
              `}
            >
              {event.title}
            </div>
          ))}
          {dayEvents.length > 3 && (
            <div className="text-[7px] sm:text-[9px] text-muted-foreground px-1">
              +{dayEvents.length - 3} more
            </div>
          )}
        </div>
      )}
    </div>
  );
};



  return (
    <div className="min-h-screen bg-gradient-muted">
      <VendorNavbar onAddEvent={addEvent} />
      
      <main className="pt-28 px-4 md:px-8 pb-16">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">Event Calendar</h1>
            <p className="text-muted-foreground">Track your bookings and upcoming events</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Calendar */}
            <Card className="border-border rounded-2xl lg:col-span-2">
              <CardContent className="p-2 sm:p-4 md:p-6">
                <div className="mb-4 flex flex-wrap gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-primary"></div>
                    <span className="text-xs sm:text-sm text-muted-foreground">Events I booked</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-secondary"></div>
                    <span className="text-xs sm:text-sm text-muted-foreground">Events booked for me</span>
                  </div>
                </div>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  className="rounded-xl border w-full"
                  classNames={{
                    months: "w-full",
                    month: "w-full",
                    table: "w-full border-collapse mt-5",
                    head_cell: "text-muted-foreground w-full font-medium text-[9px] sm:text-xs p-0.5 sm:p-1.5 border border-border",
                    cell: "p-0 relative focus-within:relative focus-within:z-20 w-full border border-border",
                    day: "h-full w-full p-0 font-normal hover:bg-accent/50",
                    day_selected: "bg-primary/10 text-primary hover:bg-primary/20",
                    day_today: "bg-accent/30",
                  }}
                  components={{
                    Day: ({ date }) => {
                      return (
                        <div className="h-full w-full p-0 cursor-pointer" onClick={() => setSelectedDate(date)}>
                          {customDayContent(date)}
                        </div>
                      );
                    },
                  }}
                />
              </CardContent>
            </Card>

            {/* Selected Date Events */}
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold text-foreground">
                {selectedDate
                  ? selectedDate.toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })
                  : "Select a date"}
              </h2>

              {selectedDateEvents.length === 0 ? (
                <Card className="border-border rounded-2xl">
                  <CardContent className="p-8 text-center">
                    <p className="text-muted-foreground">No events scheduled for this date</p>
                  </CardContent>
                </Card>
              ) : (
                selectedDateEvents.map((event) => (
                  <Card
                    key={event.id}
                    className={`border-l-4 rounded-2xl transition-all hover:shadow-lg ${
                      event.type === "booked_by_me"
                        ? "border-l-primary"
                        : "border-l-secondary"
                    }`}
                  >
                    <CardContent className="p-6">
                      <div className="space-y-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className="text-xl font-semibold text-foreground mb-1">
                              {event.title}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              {event.type === "booked_by_me"
                                ? `Client: ${event.client}`
                                : `Booked by: ${event.bookedBy}`}
                            </p>
                          </div>
                          <Badge
                            variant={event.status === "completed" ? "secondary" : "default"}
                            className={
                              event.status === "completed"
                                ? "bg-success/20 text-success border-success/30"
                                : "bg-primary/20 text-primary border-primary/30"
                            }
                          >
                            {event.status === "completed" ? "Completed" : "Upcoming"}
                          </Badge>
                        </div>
                        
                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4" />
                            <span>{event.time}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4" />
                            <span>{event.location}</span>
                          </div>
                        </div>

                        {event.notes && (
                          <div className="mt-2 p-3 bg-muted/50 rounded-lg">
                            <p className="text-sm text-muted-foreground"><span className="font-semibold text-foreground">Notes:</span> {event.notes}</p>
                          </div>
                        )}

                        <div className="flex items-center justify-between pt-2">
                          {event.status === "completed" && (
                            <p className="text-xs text-accent font-medium">
                              ⚠️ Please pay remaining amount
                            </p>
                          )}
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => openNoteDialog(event)}
                            className="ml-auto"
                          >
                            <Plus className="h-4 w-4 mr-1" />
                            {event.notes ? "Edit Note" : "Add Note"}
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Note Dialog */}
      <Dialog open={noteDialogOpen} onOpenChange={setNoteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {selectedEvent?.notes ? "Edit Note" : "Add Note"} - {selectedEvent?.title}
            </DialogTitle>
            <DialogDescription>
              Add personal notes or reminders for this event
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="note">Note</Label>
              <Textarea
                id="note"
                placeholder="Add your notes here..."
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                className="mt-2 min-h-[120px]"
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setNoteDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleSaveNote}>
                Save Note
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default VendorCalendar;
