import { Component, inject, OnInit, signal } from '@angular/core';
import { infoRickService } from '../services/info.rick.service';
import { error } from 'console';

@Component({
  selector: 'person-component',
  templateUrl: './person.component.html',
})
export class personComponent implements OnInit {
  protected readonly apiService = inject(infoRickService);
  protected persons = signal<any[]>([]);
  protected findPerson = signal<any | null>(null);

  ngOnInit(): void {
    this.apiService.getPersons().subscribe({
      next: (person) => {
        this.persons.set(person);
      },
      error: (error) => {
        console.log(error);
      },
    });
  }
}
