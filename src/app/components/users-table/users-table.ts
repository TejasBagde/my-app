import { CommonModule, DatePipe, isPlatformBrowser } from '@angular/common';
import { Component, inject, Inject, OnDestroy, OnInit, PLATFORM_ID } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { ChipModule } from 'primeng/chip';
import { TableModule } from 'primeng/table';
import { formArrayModelReq } from '../../models/formArrayModel';
import { ApiService } from '../../services/api-service';
import { LoaderService } from '../../services/loader-service';
import { Subject, takeUntil } from 'rxjs';
import { DialogModule } from 'primeng/dialog';
import { FloatLabelModule } from 'primeng/floatlabel';
import { SelectModule } from 'primeng/select';
import { RadioButtonModule } from 'primeng/radiobutton';
import { DatePickerModule } from 'primeng/datepicker';
import { InputTextModule } from 'primeng/inputtext';

import { EditorModule } from 'primeng/editor';
import { MessageModule } from 'primeng/message';
import { DragDropModule } from 'primeng/dragdrop';
import { SkeletonModule } from 'primeng/skeleton';


export function richTextRequired(control: AbstractControl): ValidationErrors | null {
  const value = control.value;
  if (!value) {
    return { required: true };
  }
  const div = document.createElement('div');
  div.innerHTML = value;
  const text = div.textContent?.trim() || '';
  return text.length === 0 ? { required: true } : null;
}

@Component({
  selector: 'app-users-table',
  imports: [CardModule, TableModule, ChipModule, ButtonModule, CommonModule, ReactiveFormsModule, DialogModule, FloatLabelModule,
    SelectModule, RadioButtonModule, DatePickerModule, InputTextModule, EditorModule, MessageModule, DragDropModule, SkeletonModule],
  templateUrl: './users-table.html',
  styleUrl: './users-table.scss',
  providers: [DatePipe]
})
export class UsersTable implements OnInit, OnDestroy {
  usersList: any[] = [];
  countries: any[] = [];

  date: Date | undefined;
  updateUserVisible: boolean = false;
  updatingUserId: any;

  destroy$ = new Subject<boolean>();
  // isBrowser = false;

  isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  updateForm!: FormGroup;
  constructor(private formBuilder: FormBuilder,
    private apiService: ApiService,
    private loaderService: LoaderService,
    @Inject(PLATFORM_ID) private platformId: Object) {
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
      Description: ['', [richTextRequired]],

      Skills: this.formBuilder.array([this.createSkills()]),
    });

    this.updateForm.valueChanges.subscribe((value) => {
      const fullName = [value.FirstName, value.MiddleName, value.LastName]
        .filter(Boolean)
        .join(' ');
      this.updateForm.patchValue({ FullName: fullName }, { emitEvent: false });
    });
  };

  private createSkills() {
    return this.formBuilder.control('', Validators.required);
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


  getPlainText(html: string | null | undefined): string {
    if (!html) return '';
    if (!isPlatformBrowser(this.platformId)) {
      return html.replace(/<[^>]*>/g, '');
    }

    const div = document.createElement('div');
    div.innerHTML = html;
    return div.textContent?.trim() || '';
  }

  onRowReorder(event: any) {
    this.usersList = [...this.usersList];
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

  closeUpdateModal() {
    this.updateUserVisible = false;
    this.updateForm.reset();
  }
  selectedUser!: formArrayModelReq;

  updateModal(userdetails: formArrayModelReq) {
    this.selectedUser = userdetails;
    this.updateForm.reset();
    this.updateUserVisible = true;
  }

  getCountry(event: any) {
    const countryName = event.value;
    if (countryName.length >= 3) {
      console.log(countryName);
    } else {
      console.log(countryName.name);
    }
  }

  onUpdateDialogShow() {
    const u = this.selectedUser;

    this.updateForm.patchValue({
      id: u.id, // ✅ FIX ID
      FirstName: u.FirstName,
      MiddleName: u.MiddleName,
      LastName: u.LastName,
      Birth: u.Birth,
      Religion: u.Religion,
      Nationality: u.Nationality,
      Gender: u.Gender,
      MaritalStatus: u.MaritalStatus,
      Country: u.Country,
      Pincode: u.Pincode,
      State: u.State,
      City: u.City,
      Address: u.Address,
      Date: u.Date ? new Date(u.Date) : null,

      // ✅ Editor HTML
      Description: u.Description
    });

    // // Skills
    // this.Skills.clear();
    // u.Skills?.forEach(skill =>
    //   this.Skills.push(this.formBuilder.control(skill, Validators.required))
    // );
  }

  ngOnDestroy(): void {
    this.destroy$.next(true);
    this.destroy$.complete();
  }

}
