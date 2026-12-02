import { describe, beforeEach, it, expect } from 'vitest';

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { provideHttpClient } from '@angular/common/http';

import { provideRouter } from '@angular/router';

import { MemberForm } from './member-form';

describe('MemberForm', () => {

  let fixture: ComponentFixture<MemberForm>;

  let component: MemberForm;

  beforeEach(async () => {

    await TestBed.configureTestingModule({

      imports: [MemberForm],

      providers: [
        provideHttpClient(),
        provideRouter([])
      ]

    }).compileComponents();

    fixture = TestBed.createComponent(MemberForm);

    component = fixture.componentInstance;

    fixture.detectChanges();

  });

  // Test 1 : Création du composant

  it('crée le composant', () => {

    expect(component).toBeTruthy();

  });

  // Test 2 : Formulaire vide

  it('refuse un formulaire vide', () => {

    expect(component.memberForm.invalid).toBe(true);

  });

  // Test 3 : Données valides

  it('accepte des données valides', () => {

    component.memberForm.setValue({

      fullName: 'Ahmed Ben Ali',
      age: 23,
      email: 'ahmed@gmail.com',
      phone: '22123456'

    });

    expect(component.memberForm.valid).toBe(true);

  });

  // Test 4 : Age inférieur à 16

  it('refuse un âge inférieur à 16', () => {

    component.memberForm.get('age')?.setValue(12);

    expect(
      component.memberForm.get('age')?.invalid
    ).toBe(true);

  });

  // Test 5 : Age décimal

  it('refuse un âge décimal', () => {

    component.memberForm.get('age')?.setValue(20.5);

    expect(
      component.memberForm.get('age')?.invalid
    ).toBe(true);

  });

  // Test 6 : Email incorrect

  it('refuse un email incorrect', () => {

    component.memberForm.get('email')?.setValue('ahmed123');

    expect(
      component.memberForm.get('email')?.invalid
    ).toBe(true);

  });

  // Test 7 : Téléphone incorrect

  it('refuse un téléphone incorrect', () => {

    component.memberForm.get('phone')?.setValue('123');

    expect(
      component.memberForm.get('phone')?.invalid
    ).toBe(true);

  });

});