import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl } from '@angular/forms';

import { InputComponent } from './input.component';

describe('InputComponent', () => {
  let component: InputComponent;
  let fixture: ComponentFixture<InputComponent>;
  let control: FormControl<string>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InputComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(InputComponent);
    component = fixture.componentInstance;
    control = new FormControl('', { nonNullable: true });
    fixture.componentRef.setInput('id', 'campo');
    fixture.componentRef.setInput('control', control);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('keeps the input value synchronized with its form control', () => {
    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    input.value = 'valor';
    input.dispatchEvent(new Event('input'));

    expect(control.value).toBe('valor');

    control.setValue('atualizado');
    fixture.detectChanges();

    expect(input.value).toBe('atualizado');
  });
});
