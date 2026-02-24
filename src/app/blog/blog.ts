import { Component } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './blog.html'
})
export class BlogComponent {
  constructor(private title: Title, private meta: Meta) {
    this.title.setTitle('Student Study Tips Blog');
    this.meta.updateTag({
      name: 'description',
      content: 'Study tips and productivity hacks for students.'
    });
  }
}