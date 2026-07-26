import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EpisodiosListComponent } from './episodios-list';

describe('EpisodiosListComponent', () => {
  let component: EpisodiosListComponent;
  let fixture: ComponentFixture<EpisodiosListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EpisodiosListComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(EpisodiosListComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
