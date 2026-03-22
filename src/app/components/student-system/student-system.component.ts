import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student-system',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-system.component.html'
})
export class StudentSystemComponent {

  students: any[] = [];
  name = '';
  registrationDate = '';
  success = false;
  today = new Date();

  addStudent() {
    if (!this.name.trim()) return;

    const date = this.registrationDate ? this.parseLocalDateTime(this.registrationDate) : new Date();

    const student = {
      name: this.name,
      date: null as any
    };

    student.date = date;

    this.students.push(student);

    this.name = '';
    this.registrationDate = '';
    this.success = true;
  }

  parseLocalDateTime(value: string) {
    const [datePart, timePart = '00:00'] = value.split('T');
    const [year, month, day] = datePart.split('-').map(Number);
    const [hour = 0, minute = 0, second = 0] = timePart.split(':').map(Number);
    return new Date(year, month - 1, day, hour, minute, second);
  }

  deleteStudent(i: number) {
    this.students.splice(i, 1);
  }

  refreshStudentDate(i: number) {
    const student = this.students[i];
    if (!student) return;

    student.date = new Date();
  }

  refreshToday() {
    this.today = new Date();
  }

}
