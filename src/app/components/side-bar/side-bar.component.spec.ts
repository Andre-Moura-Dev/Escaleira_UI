import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { SideBarComponent } from './side-bar.component';

describe('SideBarComponent', () => {
  let component: SideBarComponent;
  let fixture: ComponentFixture<SideBarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SideBarComponent],
      providers: [provideRouter([])]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SideBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should close the sidebar when the close button is clicked', () => {
    component.aberta.set(true);
    fixture.detectChanges();

    const closeButton = fixture.nativeElement.querySelector(
      'button[aria-label="Fechar menu"]'
    ) as HTMLButtonElement;
    closeButton.click();
    fixture.detectChanges();

    expect(component.aberta()).toBeFalse();
    expect(fixture.nativeElement.querySelector('.sidebar').classList.contains('aberta')).toBeFalse();
  });

  it('should reopen the sidebar from the menu button after closing it', () => {
    component.fechar();
    fixture.detectChanges();

    const openButton = fixture.nativeElement.querySelector(
      'button[aria-label="Abrir menu"]'
    ) as HTMLButtonElement;
    openButton.click();
    fixture.detectChanges();

    expect(component.recolhida()).toBeFalse();
    expect(component.aberta()).toBeTrue();
    expect(fixture.nativeElement.querySelector('.menu').classList.contains('sidebar-aberta')).toBeTrue();
  });
});
