import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './home.html'
})
export class HomeComponent {
  constructor(private title: Title, private meta: Meta) {
    this.title.setTitle('Student Life Blog - Tips for University Success');
    this.meta.updateTag({
      name: 'description',
      content: 'A blog sharing student life tips and study advice.'
    });
  }
}