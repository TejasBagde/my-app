import { Component } from '@angular/core';

import { FullCalendarModule } from '@fullcalendar/angular';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-my-schedule',
  imports: [FullCalendarModule, CardModule],
  templateUrl: './my-schedule.html',
  styleUrl: './my-schedule.scss',
})
export class MySchedule {
  calendarOptions = {
    plugins: [timeGridPlugin, interactionPlugin],
    // initialView: 'timeGridDay',
    initialView: 'timeGridWeek',
    slotMinTime: '08:00:00',
    slotMaxTime: '22:00:00',

    slotDuration: '00:30:00', // ✅ 30-minute slots
    slotLabelInterval: '00:30', // labels every 30 min
    snapDuration: '00:30:00',

    allDaySlot: false,

    events: [
      {
        title: 'Room 5 is booked',
        start: '2026-02-19T10:00:00',
        end: '2026-02-19T11:00:00',
        extendedProps: {
          bookedBy: 'Tejas Bagde',
          room: 'Meeting Room A',
        },
      },
    ],

    eventMouseEnter: (info: any) => {
      info.el.title = `Booked By: ${info.event.extendedProps.bookedBy} Room: ${info.event.extendedProps.room}`;
    },
  };
}
