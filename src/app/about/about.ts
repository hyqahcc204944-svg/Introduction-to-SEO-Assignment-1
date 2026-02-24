import { Component } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './about.html'
})
export class AboutComponent {
  constructor(private title: Title, private meta: Meta) {
    this.title.setTitle('About Student Life Blog');
    this.meta.updateTag({
      name: 'description',
      content: 'Learn about this student support blog.'
    });
  }
}