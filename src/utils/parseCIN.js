import { STATE_CODES } from '../data/stateCodes';
import { COMPANY_TYPES } from '../data/companyTypes';
import { getIndustryName } from '../data/industryCodes';
import { normalise, stripWhitespace } from './helpers';

/**
 * Validates and decodes a CIN (Corporate Identity Number).
 *
 * CIN structure (21 characters):
 *   Pos 1      — Listing status (L / U)
 *   Pos 2-6    — Industry code (5 digits, NIC-2008)
 *   Pos 7-8    — State code (2 letters)
 *   Pos 9-12   — Year of incorporation (4 digits)
 *   Pos 13-15  — Company type (3 letters)
 *   Pos 16-21  — Registration number (6 digits)
 *
 * @param {string} raw — raw user input
 * @returns {object} parsed result with decoded fields and any errors
 */
export function parseCIN(raw) {
  const cin = stripWhitespace(normalise(raw));

  // — Length check —
  if (cin.length !== 21) {
    return {
      valid: false,
      type: 'CIN',
      input: raw.trim(),
      normalised: cin,
      errors: [`Expected 21 characters, got ${cin.length}`],
    };
  }

  // — Segment extraction —
  const listingStatus = cin[0];
  const industryCode = cin.slice(1, 6);
  const stateCode = cin.slice(6, 8);
  const year = cin.slice(8, 12);
  const companyType = cin.slice(12, 15);
  const registrationNumber = cin.slice(15, 21);

  // — Validate every segment (collect ALL errors, no short-circuit) —
  const errors = [];
  const currentYear = new Date().getFullYear();

  // 1. Listing status
  if (!['L', 'U'].includes(listingStatus)) {
    errors.push(
      `Listing status '${listingStatus}' is invalid — must be L (Listed) or U (Unlisted)`
    );
  }

  // 2. Industry code — must be 5 digits
  if (!/^\d{5}$/.test(industryCode)) {
    errors.push(
      `Industry code '${industryCode}' is invalid — must be exactly 5 digits`
    );
  }

  // 3. State code — must be in lookup
  if (!/^[A-Z]{2}$/.test(stateCode)) {
    errors.push(
      `State code '${stateCode}' is invalid — must be 2 uppercase letters`
    );
  } else if (!STATE_CODES[stateCode]) {
    errors.push(
      `State code '${stateCode}' is not a recognised Indian state or UT code`
    );
  }

  // 4. Year of incorporation — must be 4 digits, 1857–current year
  if (!/^\d{4}$/.test(year)) {
    errors.push(
      `Year '${year}' is invalid — must be exactly 4 digits`
    );
  } else {
    const yearNum = parseInt(year, 10);
    if (yearNum < 1857) {
      errors.push(
        `Year '${year}' is too early — Indian company registration began in 1857`
      );
    } else if (yearNum > currentYear) {
      errors.push(
        `Year '${year}' is in the future — must be ${currentYear} or earlier`
      );
    }
  }

  // 5. Company type — must be in lookup
  if (!/^[A-Z]{3}$/.test(companyType)) {
    errors.push(
      `Company type '${companyType}' is invalid — must be 3 uppercase letters`
    );
  } else if (!COMPANY_TYPES[companyType]) {
    errors.push(
      `Company type '${companyType}' is not recognised (valid: PLC, PTC, OPC, NPL, FTC, FLC, GOI, SGC, GAP, GAT, ULL, ULT)`
    );
  }

  // 6. Registration number — must be 6 digits
  if (!/^\d{6}$/.test(registrationNumber)) {
    errors.push(
      `Registration number '${registrationNumber}' is invalid — must be exactly 6 digits`
    );
  }

  // — Build result —
  const base = {
    type: 'CIN',
    input: raw.trim(),
    normalised: cin,
    listingStatus,
    industryCode,
    stateCode,
    year,
    companyType,
    registrationNumber,
  };

  if (errors.length > 0) {
    return { ...base, valid: false, errors };
  }

  return {
    ...base,
    valid: true,
    errors: [],
    listingStatusName: listingStatus === 'L' ? 'Listed' : 'Unlisted',
    industryName: getIndustryName(industryCode),
    stateName: STATE_CODES[stateCode],
    companyTypeShort: COMPANY_TYPES[companyType].short,
    companyTypeFull: COMPANY_TYPES[companyType].full,
  };
}
