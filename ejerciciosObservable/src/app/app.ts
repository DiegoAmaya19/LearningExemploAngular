import { Component  } from '@angular/core';
import { personComponent } from './components/person.component';

@Component({
  selector: 'app-root',
  imports: [personComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
