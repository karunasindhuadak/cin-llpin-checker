# CIN & LLPIN Format Reference Guide

A complete reference guide to Indian **Corporate Identity Numbers (CIN)** and **LLP Identification Numbers (LLPIN)** issued by the Ministry of Corporate Affairs (MCA).

---

## 1. Corporate Identity Number (CIN)

A **CIN** is a unique **21-character alphanumeric code** assigned to every company registered with a Registrar of Companies (RoC) in India under the MCA.

**Example:** `L17110MH1973PLC019786`

### Segment-by-Segment Breakdown

| Position | Length | Segment | Format / Allowed Values | Example (`L17110MH1973PLC019786`) |
|----------|--------|---------|-------------------------|-----------------------------------|
| **1** | 1 char | **Listing Status** | `L` (Listed) or `U` (Unlisted) | `L` → Listed Company |
| **2–6** | 5 digits | **Industry Code** | 5-digit numeric NIC-2008 sub-class code (`00000`–`99999`) | `17110` → Paper & Paper Products (Division `17`) |
| **7–8** | 2 letters | **State Code** | 2-letter State / Union Territory RoC code | `MH` → Maharashtra |
| **9–12** | 4 digits | **Year of Incorporation** | 4-digit calendar year (`1857` – current year) | `1973` |
| **13–15** | 3 letters | **Company Type** | 3-letter legal classification code | `PLC` → Public Limited Company |
| **16–21** | 6 digits | **Registration Number** | Unique 6-digit sequential number issued by RoC | `019786` |

### Regex Pattern (Structural)

```regex
^[LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}$
```

> Structural regex checks character types, while semantic validation verifies the state code, company type code, and incorporation year range (`1857` to current year).

---

### 1.1 Listing Status Codes (Position 1)

| Code | Meaning | Description |
|------|---------|-------------|
| `L` | **Listed** | Company's shares are listed on a recognised stock exchange |
| `U` | **Unlisted** | Company's shares are not listed on a stock exchange |

---

### 1.2 Industry Code (Positions 2–6)

- Uses the **5-digit National Industrial Classification (NIC-2008)** hierarchy:
  - **First 2 digits:** Division (e.g., `62` = Computer programming, consultancy and related activities; `74` = Other professional, scientific and technical activities)
  - **3 digits:** Group
  - **4 digits:** Class
  - **5 digits:** Sub-class (exact primary business activity at incorporation)
- Validation checks that all 5 characters are digits (`0–9`). The first 2 digits map to the broad NIC division name.

---

### 1.3 State & Union Territory Codes (Positions 7–8)

Covers all **28 States** and **8 Union Territories** (plus legacy RoC codes used in older registrations):

#### States

| Code | State | Legacy Aliases |
|------|-------|----------------|
| `AP` | Andhra Pradesh | `AD` |
| `AR` | Arunachal Pradesh | — |
| `AS` | Assam | — |
| `BR` | Bihar | `BH` |
| `CG` | Chhattisgarh | `CT` |
| `GA` | Goa | — |
| `GJ` | Gujarat | — |
| `HR` | Haryana | — |
| `HP` | Himachal Pradesh | — |
| `JH` | Jharkhand | — |
| `KA` | Karnataka | — |
| `KL` | Kerala | — |
| `MP` | Madhya Pradesh | — |
| `MH` | Maharashtra | — |
| `MN` | Manipur | — |
| `ML` | Meghalaya | `ME` |
| `MZ` | Mizoram | `MI` |
| `NL` | Nagaland | — |
| `OD` | Odisha | `OR` |
| `PB` | Punjab | — |
| `RJ` | Rajasthan | — |
| `SK` | Sikkim | — |
| `TN` | Tamil Nadu | — |
| `TS` | Telangana | `TG` |
| `TR` | Tripura | — |
| `UP` | Uttar Pradesh | — |
| `UK` | Uttarakhand | `UT` |
| `WB` | West Bengal | — |

#### Union Territories

| Code | Union Territory | Legacy Aliases |
|------|-----------------|----------------|
| `AN` | Andaman and Nicobar Islands | — |
| `CH` | Chandigarh | — |
| `DD` | Dadra & Nagar Haveli and Daman & Diu | `DN` |
| `DL` | Delhi | — |
| `JK` | Jammu & Kashmir | — |
| `LA` | Ladakh | — |
| `LD` | Lakshadweep | — |
| `PY` | Puducherry | — |

---

### 1.4 Year of Incorporation Rules (Positions 9–12)

- Must be **4 numeric digits** (`\d{4}`).
- Minimum valid year: **`1857`** (first modern Joint Stock Companies Act in India).
- Maximum valid year: **current calendar year** (future years such as `2030` are rejected).

---

### 1.5 Company Type Codes (Positions 13–15)

| Code | Short Name | Full Description |
|------|------------|------------------|
| `PLC` | Public Limited | Public Limited Company |
| `PTC` | Private Limited | Private Limited Company |
| `OPC` | One Person Company | One Person Company |
| `NPL` | Not-for-Profit (Sec 8) | Not-for-Profit License Company (Section 8) |
| `FTC` | Foreign Company | Foreign Company Subsidiary (Private) |
| `FLC` | Financial Lease (Public) | Financial Lease Company (Public) |
| `GOI` | Govt. of India | Government of India Company |
| `SGC` | State Govt. Company | State Government Company |
| `GAP` | Guarantee (Public) | Company Limited by Guarantee (Public) |
| `GAT` | Guarantee (Private) | Company Limited by Guarantee (Private) |
| `ULL` | Unlimited (Public) | Unlimited Liability Company (Public) |
| `ULT` | Unlimited (Private) | Unlimited Liability Company (Private) |

---

### 1.6 Registration Number (Positions 16–21)

- **6 numeric digits** (`\d{6}`), zero-padded on the left (e.g., `019786`).
- Assigned sequentially by the relevant RoC office upon incorporation.

---

## 2. LLP Identification Number (LLPIN)

An **LLPIN** is issued by the MCA to Limited Liability Partnerships registered under the LLP Act, 2008.

**Example:** `AAB-1234`

### Format Breakdown

| Segment | Length | Format | Description |
|---------|--------|--------|-------------|
| **Alphabetic Prefix** | 3 chars | `A–Z` | Chronological 3-letter series (`AAA`, `AAB`, `AAC`, ...) |
| **Separator** | 1 char | `-` | Hyphen separator |
| **Numeric Suffix** | 4 digits | `0–9` | Sequential 4-digit registration number within the block |

### Regex Pattern

```regex
^[A-Z]{3}-\d{4}$
```

### Key Differences vs. CIN

- An LLPIN is a **purely sequential identifier** — it does **not** encode state, year of incorporation, industry code, or listing status.
- Validation verifies structural format (`AAA-1234`), normalising lowercase letters, extra whitespace, and optionally auto-inserting the hyphen if entered as 7 characters (`AAB1234` → `AAB-1234`).
