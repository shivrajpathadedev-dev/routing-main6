import { Injectable } from '@angular/core';
import { IFairs } from '../models/fairs';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FairsService {
fairsArr: Array<IFairs> = [
  {
    fairId: '95c72a8fdd3ef40031c4a201',
    fairName: 'Dubai Global Teaching Summit',
    startDate: 1722470400,
    endDate: 1722643200,
    timezoneId: 'Arabian Standard Time',
    location: {
      addressOne: 'Dubai World Trade Centre',
      addressTwo: 'Sheikh Zayed Road',
      city: 'Dubai',
      state: 'Dubai',
      country: 'United Arab Emirates',
      zip: '00000'
    },
    numberOfUsersRegistered: 175,
    numberOfSchoolsRegistered: 81,
    isCandidateRegistered: true,
    bannerUrl: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c',
    showRegisteredUsersToCandidate: true,
    showRegisteredUsersToSchools: true,
    showRegisteredSchoolsToCandidate: true,
    showRegisteredSchoolsToSchools: false,
    fairStatus: 'published',
    fairStartTime: '9:00 AM',
    fairEndTime: '6:00 PM',
    type: 'InPerson',
    candidateDescription:
      '<p>Explore teaching opportunities with international schools across the Middle East.</p>',
    schoolDescription:
      '<p>Meet skilled educators looking for exciting international teaching roles.</p>'
  },

  {
    fairId: '95c72a8fdd3ef40031c4a202',
    fairName: 'Sydney International Education Expo',
    startDate: 1725148800,
    endDate: 1725321600,
    timezoneId: 'AUS Eastern Standard Time',
    location: {
      addressOne: 'International Convention Centre Sydney',
      addressTwo: '14 Darling Drive',
      city: 'Sydney',
      state: 'New South Wales',
      country: 'Australia',
      zip: '2000'
    },
    numberOfUsersRegistered: 126,
    numberOfSchoolsRegistered: 64,
    isCandidateRegistered: false,
    bannerUrl: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9',
    showRegisteredUsersToCandidate: false,
    showRegisteredUsersToSchools: true,
    showRegisteredSchoolsToCandidate: true,
    showRegisteredSchoolsToSchools: true,
    fairStatus: 'published',
    fairStartTime: '10:00 AM',
    fairEndTime: '5:30 PM',
    type: 'InPerson',
    candidateDescription:
      '<p>Connect with leading schools and discover new education career opportunities.</p>',
    schoolDescription:
      '<p>Recruit experienced teachers and education professionals from around the world.</p>'
  },

  {
    fairId: '95c72a8fdd3ef40031c4a203',
    fairName: 'Singapore Virtual Teacher Connect',
    startDate: 1727740800,
    endDate: 1727740800,
    timezoneId: 'Singapore Standard Time',
    location: null,
    numberOfUsersRegistered: 245,
    numberOfSchoolsRegistered: 96,
    isCandidateRegistered: true,
    bannerUrl: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd',
    showRegisteredUsersToCandidate: true,
    showRegisteredUsersToSchools: false,
    showRegisteredSchoolsToCandidate: true,
    showRegisteredSchoolsToSchools: false,
    fairStatus: 'published',
    fairStartTime: '11:00 AM',
    fairEndTime: '4:00 PM',
    type: 'Virtual',
    candidateDescription:
      '<p>Connect online with international schools hiring teachers across Asia.</p>',
    schoolDescription:
      '<p>Interview qualified teaching candidates through our online recruitment platform.</p>'
  },

  {
    fairId: '95c72a8fdd3ef40031c4a204',
    fairName: 'New York Education Career Expo',
    startDate: 1730419200,
    endDate: 1730592000,
    timezoneId: 'Eastern Standard Time',
    location: {
      addressOne: 'Jacob K. Javits Convention Center',
      addressTwo: '429 11th Avenue',
      city: 'New York',
      state: 'New York',
      country: 'United States',
      zip: '10001'
    },
    numberOfUsersRegistered: 198,
    numberOfSchoolsRegistered: 102,
    isCandidateRegistered: false,
    bannerUrl: 'https://images.unsplash.com/photo-1485871981521-5b1fd3805eee',
    showRegisteredUsersToCandidate: false,
    showRegisteredUsersToSchools: true,
    showRegisteredSchoolsToCandidate: true,
    showRegisteredSchoolsToSchools: true,
    fairStatus: 'draft',
    fairStartTime: '8:30 AM',
    fairEndTime: '5:00 PM',
    type: 'InPerson',
    candidateDescription:
      '<p>Meet schools and education organizations offering exciting career opportunities.</p>',
    schoolDescription:
      '<p>Find talented educators for teaching, leadership and administrative positions.</p>'
  },

  {
    fairId: '95c72a8fdd3ef40031c4a205',
    fairName: 'London Virtual Education Fair',
    startDate: 1733011200,
    endDate: 1733011200,
    timezoneId: 'GMT Standard Time',
    location: null,
    numberOfUsersRegistered: 267,
    numberOfSchoolsRegistered: 113,
    isCandidateRegistered: true,
    bannerUrl: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad',
    showRegisteredUsersToCandidate: true,
    showRegisteredUsersToSchools: true,
    showRegisteredSchoolsToCandidate: false,
    showRegisteredSchoolsToSchools: false,
    fairStatus: 'published',
    fairStartTime: '9:30 AM',
    fairEndTime: '3:30 PM',
    type: 'Virtual',
    candidateDescription:
      '<p>Meet UK and European schools through live virtual recruitment sessions.</p>',
    schoolDescription:
      '<p>Connect with educators searching for international career opportunities.</p>'
  },

  {
    fairId: '95c72a8fdd3ef40031c4a206',
    fairName: 'Amsterdam International Schools Fair',
    startDate: 1735689600,
    endDate: 1735862400,
    timezoneId: 'Central European Standard Time',
    location: {
      addressOne: 'RAI Amsterdam',
      addressTwo: 'Europaplein 24',
      city: 'Amsterdam',
      state: 'North Holland',
      country: 'Netherlands',
      zip: '1078 GZ'
    },
    numberOfUsersRegistered: 154,
    numberOfSchoolsRegistered: 69,
    isCandidateRegistered: false,
    bannerUrl: 'https://images.unsplash.com/photo-1534351590666-13e3e96b5017',
    showRegisteredUsersToCandidate: true,
    showRegisteredUsersToSchools: false,
    showRegisteredSchoolsToCandidate: true,
    showRegisteredSchoolsToSchools: true,
    fairStatus: 'published',
    fairStartTime: '8:00 AM',
    fairEndTime: '4:30 PM',
    type: 'InPerson',
    candidateDescription:
      '<p>Discover teaching and leadership opportunities at international schools across Europe.</p>',
    schoolDescription:
      '<p>Recruit qualified teachers and school leaders from diverse professional backgrounds.</p>'
  }
];
  constructor() { }

 fetchFairsArr(): Observable<IFairs[]> {
    return of(this.fairsArr)
  }

  fetchFairsId(id:string):Observable<IFairs>{
    let fairs=this.fairsArr.find(t=>t.fairId===id)!;
    return of(fairs)
  }
}
