import { CommonModule, DatePipe } from '@angular/common';
import { Component, OnDestroy } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CountryModelReq, formArrayModelReq } from '../../models/formArrayModel';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';
import { RadioButtonModule } from 'primeng/radiobutton';
import { FloatLabelModule } from 'primeng/floatlabel';
import { CardModule } from 'primeng/card';
import { ApiService } from '../../services/api-service';
import { Subject, takeUntil } from 'rxjs';
import { TableModule } from 'primeng/table';
import { DialogModule } from 'primeng/dialog';
import { ChipModule } from 'primeng/chip';

import { FullCalendarModule } from '@fullcalendar/angular';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { LoaderService } from '../../services/loader-service';

@Component({
  selector: 'app-registration-form',
  imports: [
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    SelectModule,
    DatePickerModule,
    CommonModule,
    RadioButtonModule,
    FloatLabelModule,
    CardModule,
    TableModule,
    DialogModule,
    FullCalendarModule,
    ChipModule,
  ],
  templateUrl: './registration-form.html',
  styleUrl: './registration-form.scss',
  providers: [DatePipe],
})
export class RegistrationForm implements OnDestroy {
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

  countries: any[] = [];
  usersList: any[] = [];
  selectedCountry: string | undefined;

  registrationForm!: FormGroup;
  updateForm!: FormGroup;

  Date = new Date();
  date: Date | undefined;
  isBrowser = false;

  visible: boolean = false;
  updateUserVisible: boolean = false;

  updatingUserId: any;

  destroy$ = new Subject<boolean>();

  constructor(
    private formBuilder: FormBuilder,
    private datepipe: DatePipe,
    private apiService: ApiService,
    private loaderService: LoaderService,
  ) {
    this.isBrowser = typeof window !== 'undefined';

    this.registrationForm = this.formBuilder.group({
      id: [''],
      FirstName: ['', [Validators.required]],
      MiddleName: ['', [Validators.required]],
      LastName: ['', [Validators.required]],
      FullName: ['', [Validators.required]],
      Birth: ['', [Validators.required]],
      Religion: ['', [Validators.required]],
      Nationality: ['', [Validators.required]],
      Gender: ['', [Validators.required]],
      MaritalStatus: ['', [Validators.required]],
      Country: ['', [Validators.required]],
      Pincode: ['', [Validators.required]],
      State: ['', [Validators.required]],
      City: ['', [Validators.required]],
      Address: ['', [Validators.required]],
      Date: ['', [Validators.required]],

      Skills: this.formBuilder.array([this.createSkills()]),
    });

    this.registrationForm.valueChanges.subscribe((value) => {
      const fullName = [value.FirstName, value.MiddleName, value.LastName]
        .filter(Boolean)
        .join(' ');
      this.registrationForm.patchValue({ FullName: fullName }, { emitEvent: false });
    });

    this.updateForm = this.formBuilder.group({
      id: [''],
      FirstName: ['', [Validators.required]],
      MiddleName: ['', [Validators.required]],
      LastName: ['', [Validators.required]],
      FullName: ['', [Validators.required]],
      MaritalStatus: ['', [Validators.required]],
      Birth: ['', [Validators.required]],
      Religion: ['', [Validators.required]],
      Nationality: ['', [Validators.required]],
      Gender: ['', [Validators.required]],
      Country: ['', [Validators.required]],
      Pincode: ['', [Validators.required]],
      State: ['', [Validators.required]],
      City: ['', [Validators.required]],
      Address: ['', [Validators.required]],
      Date: ['', [Validators.required]],

      Skills: this.formBuilder.array([this.createSkills()]),
    });

    this.updateForm.valueChanges.subscribe((value) => {
      const fullName = [value.FirstName, value.MiddleName, value.LastName]
        .filter(Boolean)
        .join(' ');
      this.updateForm.patchValue({ FullName: fullName }, { emitEvent: false });
    });
  }

  trackByIndex(index: number) {
    return index;
  }

  private createSkills() {
    return this.formBuilder.control('', Validators.required);
  }

  get Skills(): FormArray {
    return this.registrationForm.get('Skills') as FormArray;
  }

  addSkills() {
    this.Skills.push(this.createSkills());
  }

  removeSkills(index: number) {
    this.Skills.removeAt(index);
  }

  ngOnInit(): void {
    this.countries = [
      { name: 'Australia', code: 'AU' },
      { name: 'Brazil', code: 'BR' },
      { name: 'China', code: 'CN' },
      { name: 'Egypt', code: 'EG' },
      { name: 'France', code: 'FR' },
      { name: 'Germany', code: 'DE' },
      { name: 'India', code: 'IN' },
      { name: 'Japan', code: 'JP' },
      { name: 'Spain', code: 'ES' },
      { name: 'United States', code: 'US' },
    ];

    this.getUser();
  }

  getUser() {
    this.loaderService.showLoader();
    this.apiService
      .getUser()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res: any) => {
          this.loaderService.hideLoader();
          if (res) {
            this.usersList = res;
            const userDetails = res[0];
            this.registrationForm.patchValue({
              id: userDetails.Id,
              FirstName: userDetails.FirstName,
              MiddleName: userDetails.MiddleName,
              LastName: userDetails.LastName,
              Birth: userDetails.Birth,
              Religion: userDetails.Religion,
              Nationality: userDetails.Nationality,
              Gender: userDetails.Gender,
              MaritalStatus: userDetails.MaritalStatus,
              Country: userDetails.Country,
              Pincode: userDetails.Pincode,
              State: userDetails.State,
              City: userDetails.City,
              Address: userDetails.Address,
              Date: userDetails.Date ? new Date(userDetails.Date) : null,
            });

            this.Skills.clear();

            userDetails.Skills.forEach((skill: string) => {
              this.Skills.push(this.formBuilder.control(skill, Validators.required));
            });

            console.log('fetchuser', res);
          } else {
            console.log('Data not found');
          }
        },
        error: (err) => {
          this.loaderService.hideLoader();
          console.log('An unexpected error occurred', err);
        },
      });
  }

  deleteUser(userId: formArrayModelReq['id']) {
    this.loaderService.showLoader();
    this.apiService
      .deleteUser(userId)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res) => {
          this.loaderService.hideLoader();
          if (res) {
            this.getUser();
            console.log('User is removed');
          } else {
            console.log('Data not found');
          }
        },
        error: (err) => {
          this.loaderService.hideLoader();
          console.log('An unexpected error occurred', err);
        },
      });
  }

  updateModal(userdetails: formArrayModelReq) {
    this.updateUserVisible = true;
    this.updateForm.reset();
    this.updateForm.patchValue({
      id: userdetails.id,
      FirstName: userdetails.FirstName,
      MiddleName: userdetails.MiddleName,
      LastName: userdetails.LastName,
      Birth: userdetails.Birth,
      Religion: userdetails.Religion,
      Nationality: userdetails.Nationality,
      Gender: userdetails.Gender,
      MaritalStatus: userdetails.MaritalStatus,
      Country: userdetails.Country,
      Pincode: userdetails.Pincode,
      State: userdetails.State,
      City: userdetails.City,
      Address: userdetails.Address,
      Date: userdetails.Date ? new Date(userdetails.Date) : null,
    });

    // Skills
    const skillsArray = this.updateForm.get('Skills') as FormArray;
    skillsArray.clear();

    userdetails?.Skills.forEach((skill) =>
      skillsArray.push(this.formBuilder.control(skill, Validators.required)),
    );
  }

  updateUser() {
    if (this.updateForm.invalid) return;

    const updatedUser = {
      id: this.updateForm.value['id'],
      ...this.updateForm.value,
    };
    this.loaderService.showLoader();
    this.apiService
      .updateUser(updatedUser.id, updatedUser)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res: any) => {
          this.loaderService.hideLoader();
          if (res) {
            console.log('User updated successfully');
            this.updateUserVisible = false;
            this.updateForm.reset();
            this.getUser();
          } else {
            console.log('Data not found');
          }
        },
        error: (err) => {
          this.loaderService.hideLoader();
          console.log('An unexpected error occurred', err);
        },
      });
  }

  getCountry(event: any) {
    const countryName = event.value;
    if (countryName.length >= 3) {
      console.log(countryName);
    } else {
      console.log(countryName.name);
    }
  }

  Submit() {
    this.registrationForm.markAllAsTouched();
    if (this.registrationForm.invalid) return;

    const contryReq: CountryModelReq = {
      name: this.registrationForm.value['Country']?.name,
      code: this.registrationForm.value['Country']?.code,
    };

    const userReq: formArrayModelReq = {
      id: this.registrationForm.value['id'],
      FirstName: this.registrationForm.value['FirstName'],
      MiddleName: this.registrationForm.value['MiddleName'],
      LastName: this.registrationForm.value['LastName'],
      FullName: this.registrationForm.value['FullName'],
      Birth: this.registrationForm.value['Birth'],
      Religion: this.registrationForm.value['Religion'],
      Nationality: this.registrationForm.value['Nationality'],
      Gender: this.registrationForm.value['Gender'],
      MaritalStatus: this.registrationForm.value['MaritalStatus'],
      Country: contryReq,
      Pincode: this.registrationForm.value['Pincode'],
      State: this.registrationForm.value['State'],
      City: this.registrationForm.value['City'],
      Address: this.registrationForm.value['Address'],
      Date:
        this.datepipe
          .transform(this.registrationForm.value['Date'], 'yyyy-MMM-dd')
          ?.toLocaleUpperCase() ?? '',
      Skills: this.Skills.value,
    };

    // NAME MIDDLENAME LASTNAME IN SINGLE FULLNAME : Done
    // FORM ARRAY: PENDING : Done
    // WITH VALIDATIONS : Done
    // BINDING DATA FORM API AND SHOW IN FORM ARRAY USING PATCH VALUE //use json server : Done

    // TASK: MAKE PRIMENGTABLE AND SHOW ALL FORM VALUES IN TABLE

    // PRIMENG: TABLE
    // DOUBLE DATE
    // EXPLORE MORE PRIMENG AND FORMARRAY

    this.loaderService.showLoader();
    this.apiService
      .addUser(userReq)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (res) => {
          this.loaderService.hideLoader();
          if (res) {
            this.registrationForm.reset();
            this.getUser();
            console.log(res);
          } else {
            console.log('Data not found');
          }
        },
        error: (err) => {
          this.loaderService.hideLoader();
          console.log('An unexpected error occurred', err);
        },
      });

    console.log('myFormData', userReq);
  }

  showDialog(user: any) {
    user = {};
    console.log(user);
    this.registrationForm.patchValue(user);
    this.visible = true;
  }

  ngOnDestroy(): void {
    this.destroy$.next(true);
    this.destroy$.complete();
  }
}
