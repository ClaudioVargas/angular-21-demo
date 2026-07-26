import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EpisodioDetalle } from './episodio-detalle';

describe('EpisodioDetalle', () => {
  let component: EpisodioDetalle;
  let fixture: ComponentFixture<EpisodioDetalle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EpisodioDetalle],
    }).compileComponents();

    fixture = TestBed.createComponent(EpisodioDetalle);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
