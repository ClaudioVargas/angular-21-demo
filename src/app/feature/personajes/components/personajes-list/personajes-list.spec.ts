import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PersonajesListComponent } from './personajes-list';

describe('PersonajesListComponent', () => {
  let component: PersonajesListComponent;
  let fixture: ComponentFixture<PersonajesListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PersonajesListComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PersonajesListComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
