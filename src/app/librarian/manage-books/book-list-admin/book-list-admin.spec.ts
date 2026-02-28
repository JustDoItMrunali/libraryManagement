import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookListAdmin } from './book-list-admin';

describe('BookListAdmin', () => {
  let component: BookListAdmin;
  let fixture: ComponentFixture<BookListAdmin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookListAdmin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BookListAdmin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
