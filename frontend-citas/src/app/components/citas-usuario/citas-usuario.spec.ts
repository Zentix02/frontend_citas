import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CitasUsuario } from './citas-usuario';

describe('CitasUsuario', () => {
  let component: CitasUsuario;
  let fixture: ComponentFixture<CitasUsuario>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CitasUsuario]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CitasUsuario);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
