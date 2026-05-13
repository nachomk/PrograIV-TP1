import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GithubUser } from './github-user';

describe('GithubUser', () => {
  let component: GithubUser;
  let fixture: ComponentFixture<GithubUser>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GithubUser],
    }).compileComponents();

    fixture = TestBed.createComponent(GithubUser);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
