# Daily Practice Worksheets Specification

## Project Overview

Create individual daily practice worksheets for the Rooks Football 8v8 contact flag football system. Each practice day gets its own single-page, printable worksheet showing exact activities/drills in linear fashion for easy time management and coordination. These worksheets will serve as field-ready coaching tools that complement the existing comprehensive online system.

## Research Findings

### Existing System Foundation
- **Complete 4-week progressive system** already established in `/practice/index.html`
- **85-minute practice sessions** with detailed structure (15min opening, 25min skills, 20min teaching, 25min scrimmage)
- **3 practices per week**: Tuesday/Thursday 6:00PM, Wednesday 5:51PM
- **Age-appropriate content** for 5-7 year old players
- **Safety-first approach** with contact progression
- **Comprehensive equipment guides** with blocking pads, cones, footballs, etc.

### Current 4-Week Schedule
**12 Total Practice Days** (3 practices per week × 4 weeks):

**Week 1**: Tuesday, Wednesday, Thursday (Foundation & Safety)
**Week 2**: Tuesday, Wednesday, Thursday (Basic Plays Introduction)  
**Week 3**: Tuesday, Wednesday, Thursday (Adding Complexity)
**Week 4**: Tuesday, Wednesday, Thursday (Full System Integration)

## Daily Worksheet Requirements

### User Requirements
1. **Individual worksheet per practice day** (12 total worksheets)
2. **Day of week and date** clearly displayed
3. **Linear time-based schedule** showing exactly what happens when
   - Tuesday/Thursday: 6:00PM start
   - Wednesday: 5:51PM start
4. **Explicit drill instructions** for each specific activity
5. **Concurrent activity groupings** when kids split into smaller groups
6. **Assistant coach delegation** sections for parallel activities
7. **Equipment transitions** clearly marked between activities

### Design Specifications

#### Format Requirements
- **Single 8.5"x11" page per week**
- **Print and lamination optimized**
- **High contrast for outdoor visibility**
- **Professional layout suitable for parents and volunteers**

#### Content Structure (per daily worksheet)
1. **Header Section**
   - **Practice day**: "Week 1 - Tuesday" or "Week 3 - Thursday" etc.
   - **Date field**: ____________ (fill in actual date)
   - **Start time**: 6:00PM or 5:51PM (depending on day)
   - **Weather check**: ☐ Clear ☐ Cloudy ☐ Hot ☐ Cold
   - **Equipment setup checklist**

2. **Linear Time Schedule**
   - **Clock times** in left column (6:00, 6:05, 6:10, etc.)
   - **Activity name** and duration
   - **Transition cues** ("Whistle - move to stations")
   - **Equipment changes** noted

3. **Concurrent Activities Section**
   - **Visual grouping** when kids split into multiple stations
   - **Station assignments** (Group A, Group B, Group C)
   - **Assistant coach instructions** for each station
   - **Rotation timing** and signals

4. **Detailed Drill Instructions**
   - **Step-by-step process** for each activity
   - **Safety checkpoints** throughout practice
   - **Success criteria** for each drill
   - **Troubleshooting notes** for common issues

5. **Practice Flow Indicators**
   - **Energy level** expected (High/Medium/Low)
   - **Contact level** for the day
   - **Skills focus** for this specific practice
   - **End-of-practice goals** achieved

#### Daily Worksheet Examples

### Example: Week 1 - Tuesday (Foundation Day)
**Practice Focus**: Position introduction, basic rules, equipment familiarization
**Start Time**: 6:00PM | **Duration**: 85 minutes | **Contact Level**: None

**Linear Schedule**:
```
6:00-6:05  Arrival & Equipment Check
           ↓ Equipment: Flag belts, basic setup
6:05-6:15  Team Circle & Warm-up
           - "Adventure warm-up" theme
           - Name games and introductions
6:15-6:25  Position Teaching (Whole Group)
           - Show 8v8 formation with cones
           - Each player finds their "home cone"
6:25-6:40  Station Rotation (3 Groups - 5 min each)
           ┌─ Station A: Flag Pulling Practice
           │  Coach focus: 2-hand technique
           ├─ Station B: Athletic Stance Drill  
           │  Assistant coach: Ready position practice
           └─ Station C: Ball Handling
              Parent volunteer: Catch and secure
6:40-6:50  Formation Walkthrough (Whole Group)
           - Practice getting into position
6:50-7:15  Position Scrimmage (No Contact)
           - Walkthrough only, positioning focus
7:15-7:25  Cool Down & Parent Communication
```

### Example: Week 2 - Wednesday (Play Introduction)
**Practice Focus**: Power Run teaching, light contact introduction
**Start Time**: 5:51PM | **Duration**: 85 minutes | **Contact Level**: Light/Supervised

**Concurrent Activities Example**:
```
6:15-6:30  Skills Stations (15 min - 3 rotations of 5 min)
           
           ┌─ Station A: Handoff Timing (Offense Focus)
           │  • Coach instruction: QB/RB timing
           │  • Equipment: 2 footballs
           │  • Success: Clean exchange 5 times
           │
           ├─ Station B: Light Blocking Practice
           │  • Assistant coach: Proper stance
           │  • Equipment: Blocking pads
           │  • Success: 3-second sustained push
           │
           └─ Station C: Flag Pulling with Movement  
              • Parent helper: Moving targets
              • Equipment: Cones for boundaries
              • Success: Clean 2-hand pulls
```

## Technical Implementation

### File Structure
```
/daily-practice-worksheets/
├── week-1-tuesday.html          (Foundation & Position Teaching)
├── week-1-wednesday.html        (Basic Blocking Introduction) 
├── week-1-thursday.html         (First Contact Practice)
├── week-2-tuesday.html          (Power Run Focus)
├── week-2-wednesday.html        (Quick Slant Introduction)
├── week-2-thursday.html         (Defense Focus Day)
├── week-3-tuesday.html          (Sweep Right Introduction)
├── week-3-wednesday.html        (Goal Line Defense)
├── week-3-thursday.html         (Game Situations)
├── week-4-tuesday.html          (Deep Passing)
├── week-4-wednesday.html        (Pick Play & Prevent Defense)
├── week-4-thursday.html         (Championship Ready)
└── daily-worksheets-print.css
```

### Print Optimization
- **CSS print styles** optimized for 8.5"x11"
- **Single page layout** with no page breaks
- **High contrast colors** for outdoor visibility
- **Large fonts** for quick reading during practice
- **Lamination-friendly design** with proper margins

### Integration with Existing System
- **Reference existing detailed content** (not duplicate)
- **Link to comprehensive guides** for deeper instruction
- **Maintain visual consistency** with current site design
- **Use existing color coding** system for plays/positions

## Daily Worksheet Content Requirements

### Each Daily Worksheet Must Include:

1. **Header Information**
   - Practice day and week (e.g., "Week 2 - Wednesday")
   - Date field to fill in
   - Start time (6:00PM or 5:51PM)
   - Weather check boxes
   - Total duration (85 minutes)
   - Contact level for the day

2. **Equipment Setup Section**
   - Required equipment list
   - Setup instructions with timing
   - Assignment of setup tasks to assistants

3. **Linear Practice Timeline**
   - Exact start and end times for each activity
   - Activity names and descriptions
   - Transition cues and signals
   - Equipment changes between activities

4. **Concurrent Station Details**
   - When kids split into multiple groups
   - Specific instructions for each station
   - Assistant coach/parent assignments
   - Rotation timing and signals
   - Success criteria for each station

5. **Drill Instructions**
   - Step-by-step instructions for each drill
   - Safety checkpoints and reminders
   - Common mistakes and corrections
   - Success indicators

6. **End-of-Practice**
   - Cool down activities
   - Equipment cleanup assignments
   - Parent communication points
   - Next practice preview

## Success Metrics

### Coach Experience
- [ ] Can follow worksheet without referencing other materials during practice
- [ ] Smooth transitions between activities with clear timing
- [ ] Assistant coaches know exactly what to do at each station
- [ ] Parents can effectively help when assigned to stations
- [ ] Equipment setup and breakdown is efficient

### Daily Practice Flow
- [ ] Linear timeline keeps practice moving on schedule
- [ ] Concurrent activities maximize player engagement
- [ ] Clear delegation prevents coaching bottlenecks
- [ ] Equipment transitions are smooth and quick
- [ ] Safety standards maintained throughout each activity

## Next Steps

1. **Complete any other system changes** before worksheet implementation
2. **Extract specific activities** from existing `/practice/index.html` for each day
3. **Create 12 individual HTML worksheets** with linear timelines
4. **Design concurrent station layouts** with visual groupings
5. **Add specific drill instructions** from existing system
6. **Test print/lamination compatibility** for field use
7. **Validate timing** with actual practice scenarios

## Notes

- **12 individual daily worksheets** replace the original 4 weekly worksheet concept
- Each worksheet shows **exact linear progression** of that specific practice
- **Concurrent activities** clearly grouped when kids split into stations
- **Assistant coach instructions** built into each station description
- Focus on **minute-by-minute coaching guidance** for smooth practice flow