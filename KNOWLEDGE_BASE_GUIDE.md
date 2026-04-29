# Knowledge Base Guide

## Overview

The knowledge base is stored in `data/knowledge-base.json` and contains all the college information that the chatbot can answer directly without using AI.

## Structure

Each entry in the knowledge base has two fields:

```json
{
  "question": "The question students might ask",
  "answer": "The answer to provide"
}
```

## How to Add New Information

1. Open `data/knowledge-base.json`
2. Add a new entry to the array:

```json
{
  "question": "What is the library timing?",
  "answer": "Library is open from 8 AM to 10 PM on weekdays and 9 AM to 6 PM on weekends."
}
```

3. Save the file
4. Restart the development server or redeploy

## Best Practices

### 1. Write Clear Questions
✅ Good: "What is the admission process?"
❌ Bad: "admission"

### 2. Provide Complete Answers
✅ Good: "B.Tech fees are ₹85,000/year. MBA fees are ₹1,20,000/year."
❌ Bad: "Check website"

### 3. Use Consistent Formatting
- Use proper punctuation
- Include currency symbols (₹)
- Format phone numbers consistently
- Use proper capitalization

### 4. Cover Variations
Add multiple entries for the same topic with different phrasings:

```json
[
  {
    "question": "What are the fees?",
    "answer": "B.Tech fees are ₹85,000/year. MBA fees are ₹1,20,000/year."
  },
  {
    "question": "How much does it cost?",
    "answer": "B.Tech fees are ₹85,000/year. MBA fees are ₹1,20,000/year."
  },
  {
    "question": "What is the fee structure?",
    "answer": "B.Tech fees are ₹85,000/year. MBA fees are ₹1,20,000/year."
  }
]
```

## Recommended Topics to Cover

### Admissions
- Application process
- Eligibility criteria
- Entrance exams
- Important dates
- Required documents
- Selection process

### Academics
- Courses offered
- Departments
- Syllabus
- Examination pattern
- Grading system
- Academic calendar

### Fees & Scholarships
- Tuition fees
- Hostel fees
- Other charges
- Payment schedule
- Scholarship options
- Fee waiver criteria

### Facilities
- Hostel (boys/girls)
- Library
- Labs
- Sports facilities
- Cafeteria
- Medical facilities
- Transportation

### Placements
- Placement statistics
- Top recruiters
- Average package
- Training programs
- Internship opportunities

### Campus Life
- Clubs and societies
- Events and festivals
- Student activities
- Dress code
- College timings

### Contact Information
- Admission office
- Department contacts
- Emergency numbers
- Email addresses
- Office hours

## Example: Complete Knowledge Base

```json
[
  {
    "question": "What is the admission process?",
    "answer": "Fill the online form at college website, submit documents, appear for entrance test."
  },
  {
    "question": "What documents are required for admission?",
    "answer": "10th & 12th mark sheets, transfer certificate, migration certificate, passport size photos, and ID proof."
  },
  {
    "question": "What is the eligibility for B.Tech?",
    "answer": "Minimum 60% in 12th with Physics, Chemistry, and Mathematics. Valid JEE score required."
  },
  {
    "question": "What are the fees?",
    "answer": "B.Tech fees are ₹85,000/year. MBA fees are ₹1,20,000/year."
  },
  {
    "question": "Is hostel available?",
    "answer": "Yes, separate hostels for boys and girls. Fee is ₹40,000/year including food."
  },
  {
    "question": "What courses are offered?",
    "answer": "B.Tech (CS, ME, EE, Civil), MBA, MCA, BBA, B.Sc."
  },
  {
    "question": "When is the last date to apply?",
    "answer": "Application closes on July 15th every year."
  },
  {
    "question": "What is the placement record?",
    "answer": "95% placement rate. Average package ₹6.5 LPA. Top recruiters: TCS, Infosys, Wipro, Amazon."
  },
  {
    "question": "Are scholarships available?",
    "answer": "Yes, merit-based and need-based scholarships up to 100% fee waiver."
  },
  {
    "question": "What is the college timing?",
    "answer": "College runs from 9 AM to 5 PM, Monday to Saturday."
  },
  {
    "question": "How to contact the admission office?",
    "answer": "Call: 0123-456789, Email: admissions@college.edu"
  }
]
```

## Testing Your Changes

After updating the knowledge base:

1. **Local Testing:**
   ```bash
   npm run dev
   ```
   Visit http://localhost:3000 and test your new questions

2. **Verify JSON Syntax:**
   - Use a JSON validator (jsonlint.com)
   - Check for missing commas, brackets, or quotes

3. **Test Multiple Phrasings:**
   - Try different ways of asking the same question
   - Ensure the chatbot finds the right answer

## Common Mistakes to Avoid

❌ **Missing Comma:**
```json
{
  "question": "What are the fees?",
  "answer": "₹85,000/year"
}  // Missing comma here
{
  "question": "Is hostel available?",
  "answer": "Yes"
}
```

✅ **Correct:**
```json
{
  "question": "What are the fees?",
  "answer": "₹85,000/year"
},
{
  "question": "Is hostel available?",
  "answer": "Yes"
}
```

❌ **Unescaped Quotes:**
```json
{
  "answer": "The college's motto is "Excellence""
}
```

✅ **Correct:**
```json
{
  "answer": "The college's motto is \"Excellence\""
}
```

## Maintenance Tips

1. **Regular Updates:** Review and update information every semester
2. **User Feedback:** Track common questions that aren't answered well
3. **Seasonal Updates:** Update dates, deadlines, and time-sensitive information
4. **Consistency Check:** Ensure all answers are up-to-date and consistent

## Need Help?

If the chatbot can't answer a question from the knowledge base:
1. Check if the question uses different keywords
2. Add more variations of the question
3. Ensure the JSON syntax is valid
4. Restart the server after changes
