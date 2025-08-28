import React, { useState } from 'react';
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Avatar,
  Button,
  Chip,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Paper,
  Divider,
  Stepper,
  Step,
  StepLabel,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControlLabel,
  Checkbox,
  Slider,
  InputAdornment,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Breadcrumbs,
  Link,
} from '@mui/material';
import {
  Star,
  Verified,
  Schedule,
  AttachMoney,
  CheckCircle,
  Send,
  NavigateNext,
  AccessTime,
  Assignment,
  Description,
  Payment,
  Timeline,
  Warning,
  Info,
  CloudUpload,
  Delete,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';

const CreateProposalPage = () => {
  const navigate = useNavigate();
  const { requestId } = useParams();
  const [activeStep, setActiveStep] = useState(0);
  const [confirmationOpen, setConfirmationOpen] = useState(false);

  // Proposal form state
  const [proposalData, setProposalData] = useState({
    coverLetter: '',
    timeline: '',
    budget: 2500,
    budgetType: 'fixed',
    milestones: [
      { name: '', description: '', amount: '', deadline: '' }
    ],
    attachments: [],
    questions: '',
    availability: 'full-time',
    experience: '',
    portfolio: '',
    additionalServices: false,
    agreedToTerms: false
  });

  // Mock request data (would come from API in real app)
  const requestData = {
    id: requestId || 1,
    title: "Modern E-commerce Website Development",
    description: "Looking for an experienced developer to create a modern, responsive e-commerce website with payment integration, user accounts, and admin panel. The site should be built with React/Next.js and have a clean, professional design.",
    client: {
      name: "Jennifer Martinez",
      avatar: "https://i.pravatar.cc/60?img=20",
      rating: 4.8,
      reviews: 23,
      verified: true,
      memberSince: "2022",
      location: "San Francisco, CA"
    },
    category: "Web Development",
    budget: {
      min: 2000,
      max: 4000,
      type: "fixed"
    },
    deadline: "6 weeks",
    skills: ["React", "Next.js", "Node.js", "Payment Integration", "Responsive Design"],
    postedTime: "2 hours ago",
    proposals: 12,
    urgency: "medium",
    requirements: [
      "5+ years experience with React",
      "Portfolio of e-commerce projects",
      "Experience with payment gateways",
      "Responsive design expertise"
    ]
  };

  const steps = ['Project Details', 'Your Proposal', 'Budget & Timeline', 'Review & Submit'];

  const handleNext = () => {
    if (activeStep === steps.length - 1) {
      setConfirmationOpen(true);
    } else {
      setActiveStep((prevStep) => prevStep + 1);
    }
  };

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
  };

  const handleSubmitProposal = () => {
    setConfirmationOpen(false);
    // Simulate proposal submission
    setTimeout(() => {
      alert('🎉 Proposal submitted successfully! The client will review your proposal and get back to you.');
      navigate('/requests');
    }, 1000);
  };

  const addMilestone = () => {
    setProposalData({
      ...proposalData,
      milestones: [...proposalData.milestones, { name: '', description: '', amount: '', deadline: '' }]
    });
  };

  const removeMilestone = (index) => {
    const newMilestones = proposalData.milestones.filter((_, i) => i !== index);
    setProposalData({ ...proposalData, milestones: newMilestones });
  };

  const updateMilestone = (index, field, value) => {
    const newMilestones = [...proposalData.milestones];
    newMilestones[index][field] = value;
    setProposalData({ ...proposalData, milestones: newMilestones });
  };

  const formatBudget = (budget) => {
    return `$${budget.min.toLocaleString()} - $${budget.max.toLocaleString()}`;
  };

  // Step 1: Project Details (Read-only)
  const ProjectDetailsStep = () => (
    <Box>
      <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
        Project Overview
      </Typography>
      
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h5" sx={{ fontWeight: 600, mb: 2 }}>
            {requestData.title}
          </Typography>
          
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
            <Avatar src={requestData.client.avatar} sx={{ width: 48, height: 48 }} />
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                  {requestData.client.name}
                </Typography>
                {requestData.client.verified && (
                  <Verified sx={{ fontSize: 18, color: 'primary.main' }} />
                )}
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Star sx={{ fontSize: 16, color: 'warning.main' }} />
                <Typography variant="body2">
                  {requestData.client.rating} ({requestData.client.reviews} reviews)
                </Typography>
              </Box>
            </Box>
          </Box>

          <Typography variant="body1" sx={{ mb: 3, lineHeight: 1.6 }}>
            {requestData.description}
          </Typography>

          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                Budget Range
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <AttachMoney sx={{ fontSize: 20, color: 'success.main' }} />
                <Typography variant="h6" color="success.main">
                  {formatBudget(requestData.budget)}
                </Typography>
              </Box>
            </Grid>
            
            <Grid item xs={12} md={6}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                Timeline
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Schedule sx={{ fontSize: 20, color: 'primary.main' }} />
                <Typography variant="h6">
                  {requestData.deadline}
                </Typography>
              </Box>
            </Grid>
          </Grid>

          <Divider sx={{ my: 3 }} />

          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
            Required Skills
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
            {requestData.skills.map((skill) => (
              <Chip key={skill} label={skill} variant="outlined" color="primary" />
            ))}
          </Box>

          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 2 }}>
            Requirements
          </Typography>
          <List dense>
            {requestData.requirements.map((req, index) => (
              <ListItem key={index} sx={{ px: 0 }}>
                <ListItemIcon sx={{ minWidth: 32 }}>
                  <CheckCircle sx={{ fontSize: 20, color: 'success.main' }} />
                </ListItemIcon>
                <ListItemText primary={req} />
              </ListItem>
            ))}
          </List>
        </CardContent>
      </Card>

      <Alert severity="info" sx={{ mb: 2 }}>
        <Typography variant="body2">
          This project has received <strong>{requestData.proposals} proposals</strong> so far. 
          Make your proposal stand out by addressing all requirements and showcasing relevant experience.
        </Typography>
      </Alert>
    </Box>
  );

  // Step 2: Your Proposal
  const ProposalStep = () => (
    <Box>
      <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
        Craft Your Proposal
      </Typography>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
            Cover Letter *
          </Typography>
          <TextField
            fullWidth
            multiline
            rows={8}
            placeholder="Introduce yourself and explain why you're the perfect fit for this project. Highlight your relevant experience, approach, and what makes you unique..."
            value={proposalData.coverLetter}
            onChange={(e) => setProposalData({ ...proposalData, coverLetter: e.target.value })}
            sx={{ mb: 3 }}
          />

          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
            Relevant Experience
          </Typography>
          <TextField
            fullWidth
            multiline
            rows={4}
            placeholder="Describe your relevant experience with similar projects. Include specific examples and achievements..."
            value={proposalData.experience}
            onChange={(e) => setProposalData({ ...proposalData, experience: e.target.value })}
            sx={{ mb: 3 }}
          />

          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
            Portfolio Links (Optional)
          </Typography>
          <TextField
            fullWidth
            placeholder="Share links to your relevant work, GitHub repos, or live demos..."
            value={proposalData.portfolio}
            onChange={(e) => setProposalData({ ...proposalData, portfolio: e.target.value })}
            sx={{ mb: 3 }}
          />

          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
            Questions for the Client
          </Typography>
          <TextField
            fullWidth
            multiline
            rows={3}
            placeholder="Ask any clarifying questions about the project requirements, scope, or expectations..."
            value={proposalData.questions}
            onChange={(e) => setProposalData({ ...proposalData, questions: e.target.value })}
          />
        </CardContent>
      </Card>

      <Alert severity="warning" sx={{ mb: 2 }}>
        <Typography variant="body2">
          <strong>Tip:</strong> Personalize your proposal by addressing the client's specific needs. 
          Avoid generic templates and show that you've read the project carefully.
        </Typography>
      </Alert>
    </Box>
  );

  // Step 3: Budget & Timeline
  const BudgetTimelineStep = () => (
    <Box>
      <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
        Budget & Timeline
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                Your Budget *
              </Typography>
              
              <FormControl fullWidth sx={{ mb: 3 }}>
                <InputLabel>Budget Type</InputLabel>
                <Select
                  value={proposalData.budgetType}
                  label="Budget Type"
                  onChange={(e) => setProposalData({ ...proposalData, budgetType: e.target.value })}
                >
                  <MenuItem value="fixed">Fixed Price</MenuItem>
                  <MenuItem value="hourly">Hourly Rate</MenuItem>
                </Select>
              </FormControl>

              <Typography variant="body2" gutterBottom>
                {proposalData.budgetType === 'fixed' ? 'Total Project Cost' : 'Hourly Rate'}
              </Typography>
              <TextField
                fullWidth
                type="number"
                value={proposalData.budget}
                onChange={(e) => setProposalData({ ...proposalData, budget: parseInt(e.target.value) })}
                InputProps={{
                  startAdornment: <InputAdornment position="start">$</InputAdornment>,
                  endAdornment: proposalData.budgetType === 'hourly' && 
                    <InputAdornment position="end">/hour</InputAdornment>
                }}
                sx={{ mb: 2 }}
              />

              <Typography variant="caption" color="text.secondary">
                Client's budget: {formatBudget(requestData.budget)}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                Timeline *
              </Typography>
              
              <TextField
                fullWidth
                placeholder="e.g., 6 weeks, 2 months, etc."
                value={proposalData.timeline}
                onChange={(e) => setProposalData({ ...proposalData, timeline: e.target.value })}
                sx={{ mb: 2 }}
              />

              <FormControl fullWidth>
                <InputLabel>Availability</InputLabel>
                <Select
                  value={proposalData.availability}
                  label="Availability"
                  onChange={(e) => setProposalData({ ...proposalData, availability: e.target.value })}
                >
                  <MenuItem value="full-time">Full-time (40+ hours/week)</MenuItem>
                  <MenuItem value="part-time">Part-time (20-40 hours/week)</MenuItem>
                  <MenuItem value="weekends">Evenings/Weekends only</MenuItem>
                </Select>
              </FormControl>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {proposalData.budgetType === 'fixed' && (
        <Card sx={{ mt: 3 }}>
          <CardContent>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
              Project Milestones (Optional)
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Break down your project into milestones to help manage expectations and payments.
            </Typography>

            {proposalData.milestones.map((milestone, index) => (
              <Paper key={index} variant="outlined" sx={{ p: 2, mb: 2 }}>
                <Grid container spacing={2} alignItems="center">
                  <Grid item xs={12} md={3}>
                    <TextField
                      fullWidth
                      size="small"
                      placeholder="Milestone name"
                      value={milestone.name}
                      onChange={(e) => updateMilestone(index, 'name', e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <TextField
                      fullWidth
                      size="small"
                      placeholder="Description"
                      value={milestone.description}
                      onChange={(e) => updateMilestone(index, 'description', e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12} md={2}>
                    <TextField
                      fullWidth
                      size="small"
                      type="number"
                      placeholder="Amount"
                      value={milestone.amount}
                      onChange={(e) => updateMilestone(index, 'amount', e.target.value)}
                      InputProps={{
                        startAdornment: <InputAdornment position="start">$</InputAdornment>
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} md={2}>
                    <TextField
                      fullWidth
                      size="small"
                      type="date"
                      value={milestone.deadline}
                      onChange={(e) => updateMilestone(index, 'deadline', e.target.value)}
                      InputLabelProps={{ shrink: true }}
                    />
                  </Grid>
                  <Grid item xs={12} md={1}>
                    {proposalData.milestones.length > 1 && (
                      <Button
                        size="small"
                        color="error"
                        onClick={() => removeMilestone(index)}
                      >
                        <Delete />
                      </Button>
                    )}
                  </Grid>
                </Grid>
              </Paper>
            ))}

            <Button
              variant="outlined"
              onClick={addMilestone}
              sx={{ mt: 1 }}
            >
              Add Milestone
            </Button>
          </CardContent>
        </Card>
      )}

      <FormControlLabel
        control={
          <Checkbox
            checked={proposalData.additionalServices}
            onChange={(e) => setProposalData({ ...proposalData, additionalServices: e.target.checked })}
          />
        }
        label="I'm open to providing additional services beyond the project scope"
        sx={{ mt: 2 }}
      />
    </Box>
  );

  // Step 4: Review & Submit
  const ReviewSubmitStep = () => (
    <Box>
      <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
        Review Your Proposal
      </Typography>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
            Proposal Summary
          </Typography>
          
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" color="text.secondary">Budget</Typography>
              <Typography variant="h6" color="primary.main">
                ${proposalData.budget.toLocaleString()}
                {proposalData.budgetType === 'hourly' ? '/hour' : ''}
              </Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" color="text.secondary">Timeline</Typography>
              <Typography variant="h6">{proposalData.timeline || 'Not specified'}</Typography>
            </Grid>
          </Grid>

          <Divider sx={{ my: 3 }} />

          <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
            Cover Letter
          </Typography>
          <Typography variant="body2" sx={{ mb: 2, maxHeight: 150, overflow: 'auto' }}>
            {proposalData.coverLetter || 'No cover letter provided'}
          </Typography>

          {proposalData.experience && (
            <>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                Experience
              </Typography>
              <Typography variant="body2" sx={{ mb: 2, maxHeight: 100, overflow: 'auto' }}>
                {proposalData.experience}
              </Typography>
            </>
          )}

          {proposalData.questions && (
            <>
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                Questions for Client
              </Typography>
              <Typography variant="body2" sx={{ mb: 2 }}>
                {proposalData.questions}
              </Typography>
            </>
          )}
        </CardContent>
      </Card>

      <Alert severity="info" sx={{ mb: 3 }}>
        <Typography variant="body2">
          Once submitted, you won't be able to edit this proposal. Make sure all information is accurate.
        </Typography>
      </Alert>

      <FormControlLabel
        control={
          <Checkbox
            checked={proposalData.agreedToTerms}
            onChange={(e) => setProposalData({ ...proposalData, agreedToTerms: e.target.checked })}
          />
        }
        label="I agree to the terms of service and understand the project requirements"
      />
    </Box>
  );

  const getStepContent = (step) => {
    switch (step) {
      case 0:
        return <ProjectDetailsStep />;
      case 1:
        return <ProposalStep />;
      case 2:
        return <BudgetTimelineStep />;
      case 3:
        return <ReviewSubmitStep />;
      default:
        return 'Unknown step';
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Breadcrumbs */}
      <Breadcrumbs separator={<NavigateNext fontSize="small" />} sx={{ mb: 3 }}>
        <Link color="inherit" href="/" sx={{ textDecoration: 'none' }}>
          Home
        </Link>
        <Link color="inherit" href="/requests" sx={{ textDecoration: 'none' }}>
          Requests
        </Link>
        <Typography color="text.primary">Send Proposal</Typography>
      </Breadcrumbs>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Typography
          variant="h4"
          component="h1"
          sx={{
            fontWeight: 700,
            mb: 1,
            background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Send Your Proposal
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
          Submit a compelling proposal to win this project
        </Typography>
      </motion.div>

      {/* Stepper */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <Paper sx={{ p: 3, mb: 4 }}>
          <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
          
          {/* Step Content */}
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            {getStepContent(activeStep)}
          </motion.div>
          
          {/* Navigation Buttons */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
            <Button
              disabled={activeStep === 0}
              onClick={handleBack}
            >
              Back
            </Button>
            <Button
              variant="contained"
              onClick={handleNext}
              disabled={
                (activeStep === 1 && !proposalData.coverLetter) ||
                (activeStep === 2 && (!proposalData.budget || !proposalData.timeline)) ||
                (activeStep === 3 && !proposalData.agreedToTerms)
              }
              startIcon={activeStep === steps.length - 1 ? <Send /> : undefined}
            >
              {activeStep === steps.length - 1 ? 'Submit Proposal' : 'Next'}
            </Button>
          </Box>
        </Paper>
      </motion.div>

      {/* Confirmation Dialog */}
      <Dialog
        open={confirmationOpen}
        onClose={() => setConfirmationOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Confirm Proposal Submission</DialogTitle>
        <DialogContent>
          <Alert severity="success" sx={{ mb: 2 }}>
            You're about to submit your proposal for <strong>{requestData.title}</strong>
          </Alert>
          
          <Typography variant="body2" sx={{ mb: 2 }}>
            <strong>Your Bid:</strong> ${proposalData.budget.toLocaleString()}
            {proposalData.budgetType === 'hourly' ? '/hour' : ''}
          </Typography>
          <Typography variant="body2" sx={{ mb: 2 }}>
            <strong>Timeline:</strong> {proposalData.timeline}
          </Typography>
          <Typography variant="body2">
            The client will review your proposal and contact you if interested. 
            You'll be notified of any updates via email and in your dashboard.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmationOpen(false)}>
            Cancel
          </Button>
          <Button 
            variant="contained" 
            onClick={handleSubmitProposal}
            startIcon={<Send />}
          >
            Submit Proposal
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default CreateProposalPage;

