import '@testing-library/jest-dom';
import { describe, it, expect, beforeEach } from 'vitest';
import { Proposal } from '../../types/proposal';
import {
  updateProposalStatus,
  saveNewProposal,
} from '../../services/proposalService';
import {
  getAuthenticProjects,
  getAuthenticProjectById,
  convertProposalToProject,
} from '../../data/seedProjects';

describe('Proposal → Project Data Sync (Item C)', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('automatically converts a CENTRAL_APPROVED proposal into an active project in the project store', () => {
    const newPropData: Partial<Proposal> = {
      title: 'Nagpur-Goa Shaktipeeth Expressway Acquisition',
      projectCategory: 'Highways',
      requiringBody: 'MSRDC',
      state: 'Maharashtra',
      districts: ['Nagpur', 'Wardha'],
      villagesCount: 25,
      landExtent: { privateHa: 850.5, govtHa: 120.0, forestHa: 45.0, totalHa: 1015.5 },
      budget: { landCostCr: 1200.0, rrCostCr: 300.0, contingencyCr: 50.0, totalCostCr: 1550.0 },
      adminSanctionNo: 'MSRDC/SANCTION/2026/909',
    };

    const created = saveNewProposal(newPropData, 'Shri Officer', 'Nodal Officer');
    expect(created.status).toBe('SUBMITTED');

    // Update proposal status to CENTRAL_APPROVED
    const updated = updateProposalStatus(
      created.id,
      'CENTRAL_APPROVED',
      'Joint Secretary',
      'Central Ministry',
      'Granted Final Central Sanction'
    );

    expect(updated?.status).toBe('CENTRAL_APPROVED');

    // Verify automatically converted project exists in store
    const inductedProject = getAuthenticProjectById(created.id) || getAuthenticProjectById(created.proposalNumber);
    expect(inductedProject).toBeDefined();
    expect(inductedProject?.projectName).toBe('Nagpur-Goa Shaktipeeth Expressway Acquisition');
    expect(inductedProject?.status).toBe('ON_TRACK');
  });

  it('makes the newly inducted project accessible via getAuthenticProjectById and Projects list', () => {
    const testProposal: Proposal = {
      id: 'prop-sync-test-99',
      proposalNumber: 'REQ/2026/RAIL/099',
      title: 'Bengaluru-Chennai High-Speed Rail Corridor',
      projectCategory: 'Railways',
      requiringBody: 'HSRCL',
      nodalOfficerName: 'Smt. Officer',
      nodalOfficerContact: 'contact@hsrcl.in',
      state: 'Karnataka',
      districts: ['Bengaluru Rural', 'Kolar'],
      villagesCount: 18,
      landExtent: { privateHa: 300.0, govtHa: 50.0, forestHa: 10.0, totalHa: 360.0 },
      budget: { landCostCr: 900.0, rrCostCr: 150.0, contingencyCr: 30.0, totalCostCr: 1080.0 },
      adminSanctionNo: 'RAIL/HSRCL/2026/099',
      adminSanctionDate: '2026-03-10',
      status: 'CENTRAL_APPROVED',
      documents: [],
      scrutinyChecklist: {
        sanctionVerified: true,
        landScheduleVerified: true,
        siaApplicabilityDetermined: true,
        forestClearanceNoted: true,
      },
      history: [],
      createdDate: '2026-03-10',
      lastUpdated: '2026-03-15',
    };

    const convertedProject = convertProposalToProject(testProposal);
    expect(convertedProject).toBeDefined();

    // Accessible via getAuthenticProjectById by ID
    const byId = getAuthenticProjectById('prop-sync-test-99');
    expect(byId).toBeDefined();
    expect(byId?.projectName).toBe('Bengaluru-Chennai High-Speed Rail Corridor');

    // Accessible via getAuthenticProjectById by proposal number (projectCode)
    const byCode = getAuthenticProjectById('REQ/2026/RAIL/099');
    expect(byCode).toBeDefined();

    // Accessible via Projects list (getAuthenticProjects)
    const allProjects = getAuthenticProjects();
    const inList = allProjects.find((p) => p.projectCode === 'REQ/2026/RAIL/099');
    expect(inList).toBeDefined();
  });

  it('preserves land extent (Private, Govt, Forest) and financial budget during conversion', () => {
    const testProposal: Proposal = {
      id: 'prop-extent-test-101',
      proposalNumber: 'REQ/2026/ENERGY/777',
      title: 'Bundelkhand Solar Park Grid Connection',
      projectCategory: 'Energy',
      requiringBody: 'UPNEDA',
      nodalOfficerName: 'Shri Engineer',
      nodalOfficerContact: 'eng@upneda.org',
      state: 'Uttar Pradesh',
      districts: ['Jhansi', 'Jalaun'],
      villagesCount: 12,
      landExtent: { privateHa: 520.25, govtHa: 180.5, forestHa: 35.75, totalHa: 736.5 },
      budget: { landCostCr: 420.0, rrCostCr: 80.0, contingencyCr: 25.0, totalCostCr: 525.0 },
      adminSanctionNo: 'UPNEDA/SOLAR/2026/777',
      adminSanctionDate: '2026-02-01',
      status: 'CENTRAL_APPROVED',
      documents: [],
      scrutinyChecklist: {
        sanctionVerified: true,
        landScheduleVerified: true,
        siaApplicabilityDetermined: true,
        forestClearanceNoted: true,
      },
      history: [],
      createdDate: '2026-02-01',
      lastUpdated: '2026-02-20',
    };

    const converted = convertProposalToProject(testProposal);

    // Verify exact preservation of land extent breakdown
    expect(converted.landExtent.privatePattaHa).toBe(520.25);
    expect(converted.landExtent.govtLandHa).toBe(180.5);
    expect(converted.landExtent.forestProtectedHa).toBe(35.75);
    expect(converted.landExtent.totalHa).toBe(736.5);

    // Verify exact preservation of financial budget
    expect(converted.totalBudgetCr).toBe(525.0);
  });
});
