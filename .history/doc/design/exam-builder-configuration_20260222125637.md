# Exam Builder Configuration

## Goal

Document how the Exam Builder form works, how to extend it with new question types or options, and especially how to auto-populate the form when navigating from other pages (subjects, units, etc.).

## Entry point

- The Exam Builder page lives in [frontend/src/pages/ExamBuilder.jsx](frontend/src/pages/ExamBuilder.jsx).

## Form Sections

### 1. AI Parameters

Configuration for the AI model that generates questions.

**Current parameters:**

- **Model Engine**: Dropdown selector for different AI models (GPT-4o, Claude 3.5 Sonnet, DeepSeek R1)
- **Creativity (Temperature)**: Slider from 0 to 2 with 0.1 increments, default: 0.7
- **Max Tokens**: Slider from 256 to 4096 with 256 increments, default: 2048

**Adding new parameters:**

1. Add state variable in component:
   ```javascript
   const [newParameter, setNewParameter] = useState(defaultValue);
   ```
2. Add UI element in the "AI Parameters" grid section maintaining the same design pattern

### 2. Question Types

Selection of question types to include in the exam with advanced options.

**Current question types:**

- Multiple Choice (mutually exclusive with True/False)
- True/False (mutually exclusive with Multiple Choice)
- Short Answer
- Essay Questions (with complexity levels)
- Matching
- Fill in Blanks
- Ordering

**Mutual exclusion system:**
The form includes a generic mutual exclusion handler in [frontend/src/pages/ExamBuilder.jsx](frontend/src/pages/ExamBuilder.jsx) that prevents certain question types from being selected together:

```javascript
const handleQuestionTypeChange = (type, checked) => {
  const newTypes = { ...questionTypes, [type]: checked };

  // Add mutual exclusion rules here
  if (type === "trueFalse" && checked) {
    newTypes.multipleChoice = false;
  } else if (type === "multipleChoice" && checked) {
    newTypes.trueFalse = false;
  }

  setQuestionTypes(newTypes);
};
```

**To add mutual exclusion for new question types:**
Simply add more conditions in the `handleQuestionTypeChange` function following the pattern above.

**Additional options:**

- **Show Solutions**: Toggle between "Inline" (during exam) or "At End" (after submission)
- **Number of Questions**: Slider from 5 to 50, increments of 5
- **Difficulty Level**: Dropdown (Easy, Medium, Hard, Mixed)
- **Essay Complexity Levels**: Only visible when Essay Questions is selected. Multi-select checkboxes for Basic, Intermediate, Advanced, Expert

**Adding new question types:**

1. Add the new type to the `questionTypes` state object
2. Create a new label/card in the grid following the existing pattern with Material Icons
3. If it needs special configuration (like Essay levels), add conditional rendering below the grid

```javascript
{
  questionTypes.yourNewType && <div className="space-y-2 p-4 bg-primary/5 border border-primary/20 rounded-lg">{/* Your custom configuration here */}</div>;
}
```

### 3. Source Material

Three mutually exclusive modes for providing content to generate questions from.

**Modes:**

#### a) AI Generation

Free-form AI generation based on a custom prompt.

- Shows a textarea for the user to describe the topic and context
- Includes a placeholder example for guidance

#### b) Subject / Units

Select existing subjects and their units from the database.

- **Dynamic system**: Users can add multiple subject/unit combinations
- Each subject selector shows a dropdown of available subjects
- Once a subject is selected, a unit selector appears
- **Unit selection behavior**: If no units are selected for a subject, **all units** from that subject will be used for the exam
- Selected units are displayed as removable tags
- "Add Another Subject" button allows combining content from multiple subjects
- Remove button (trash icon) to delete subject selections
- An informative message is displayed to inform users that leaving units empty will include all units

**Data structure:**

```javascript
selectedSubjects = [
  {
    subjectId: 1,
    subjectName: "Matemáticas",
    units: ["Álgebra", "Cálculo"], // Specific units selected
  },
  {
    subjectId: 2,
    subjectName: "Física",
    units: [], // Empty array = all units will be used
  },
];
```

#### c) Upload PDF

One-time PDF upload for custom content.

- Only shows the file drop zone when this mode is selected
- Maintains the original drag-and-drop design

## Auto-populate from Other Pages

### How it works

The Exam Builder reads URL search parameters to pre-populate the form when users navigate from subject or unit pages.

**URL Parameters:**

- `subjectId`: The ID of the subject to pre-select
- `unit`: The name of the unit to pre-select (optional)

**Example URLs:**

```
/exam-builder?subjectId=1                          // Pre-select subject #1
/exam-builder?subjectId=1&unit=Álgebra            // Pre-select subject #1 and Álgebra unit
```

### Implementation

The form uses initialization functions to read URL params on mount in [frontend/src/pages/ExamBuilder.jsx](frontend/src/pages/ExamBuilder.jsx):

```javascript
const getInitialSourceMode = () => {
  const subjectId = searchParams.get("subjectId");
  return subjectId ? "subject" : "ai";
};

const getInitialSelectedSubjects = () => {
  const subjectId = searchParams.get("subjectId");
  const unitName = searchParams.get("unit");

  if (subjectId) {
    const subject = availableSubjects.find((s) => s.id === parseInt(subjectId));
    if (subject) {
      const units = unitName ? [unitName] : [];
      return [{ subjectId: subject.id, subjectName: subject.name, units }];
    }
  }
  return [];
};
```

These functions are used to initialize the state:

```javascript
const [sourceMode, setSourceMode] = useState(getInitialSourceMode);
const [selectedSubjects, setSelectedSubjects] = useState(getInitialSelectedSubjects);
```

### How to trigger from other pages

**From a Subject page:**

```javascript
import { useNavigate } from "react-router-dom";

const navigate = useNavigate();

// Button to create exam from this subject
<button onClick={() => navigate(`/exam-builder?subjectId=${subject.id}`)}>Create Exam from this Subject</button>;
```

**From a Unit within a Subject:**

```javascript
<button onClick={() => navigate(`/exam-builder?subjectId=${subject.id}&unit=${encodeURIComponent(unit.name)}`)}>Create Exam from this Unit</button>
```

**Important notes:**

- Use `encodeURIComponent()` for unit names that may contain special characters or spaces
- The subject must exist in the `availableSubjects` array (currently mock data, will be replaced with API calls)
- Multiple subjects cannot be pre-selected via URL (users must add them manually)
- If an invalid subjectId is provided, the form defaults to AI mode

## Extending the Form

### Adding new sections

Follow the semantic HTML structure with consistent styling:

```javascript
<section className="space-y-6">
  <div className="flex items-center gap-2 text-primary">
    <span className="material-symbols-outlined">your_icon</span>
    <h3 className="text-sm font-bold uppercase tracking-widest">Section Name</h3>
  </div>

  {/* Your content here */}
</section>
```

### Design patterns to maintain

- **Form controls**: Use the white/dark surface with slate borders (`bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800`)
- **Sliders**: Follow the creativity/max tokens pattern with accent-primary
- **Checkboxes/Radio**: Use hidden peer pattern with visual cards
- **Primary actions**: Cyan primary color with shadow glow effect
- **Icons**: Material Symbols Outlined font
- **Spacing**: Consistent `space-y-6` for sections, `space-y-2` for form groups

### State management

All form state is managed locally in the component with `useState`. When submitting to an API:

1. Collect all state values in the submit handler
2. Transform to API format
3. Send to backend endpoint

Example structure:

```javascript
const handleGenerateExam = () => {
  const examConfig = {
    aiParams: { modelEngine, temperature, maxTokens },
    questionTypes,
    showSolutionsMode,
    numQuestions,
    difficulty,
    essayLevels,
    sourceMode,
    sourceData: sourceMode === 'ai' ? { prompt: aiPrompt }
               : sourceMode === 'subject' ? { subjects: selectedSubjects }
               : { uploadedFile: /* file data */ }
  };

  // API call here
};
```

## Future enhancements

- Replace `availableSubjects` mock data with real API call
- Add file upload handler for PDF mode
- Add validation before form submission
- Add loading states during generation
- Persist last-used settings in localStorage
- Add templates/presets for common exam configurations
