import React, { useState } from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  TextField,
  Button,
  Avatar,
  IconButton,
  Alert,
  Snackbar,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemSecondaryAction,
  Tabs,
  Tab,
  Chip,
  Divider,
  Rating,
  LinearProgress,
  Badge,
  CircularProgress,
  Link as MuiLink,
  CardActions,
  CardMedia,
} from '@mui/material';
import {
  Person,
  Edit,
  PhotoCamera,
  Save,
  Cancel,
  Email,
  Phone,
  LocationOn,
  Work,
  Star,
  Verified,
  Public,
  Language,
  School,
  BusinessCenter,
  Link as LinkIcon,
  Facebook,
  LinkedIn,
  GitHub,
  Twitter,
  Instagram,
  Info,
  StarBorder,
  Visibility,
  Comment,
  ThumbUp,
  Share,
  CalendarToday,
  TrendingUp,
  Code,
  EmojiEvents,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useParams } from 'react-router-dom';

const ProfilePage = () => {
  const { userId } = useParams();
  const [activeTab, setActiveTab] = useState(0);
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState({ open: false, message: '', severity: 'success' });

  // Mock user data (would come from API based on userId)
  const [userData, setUserData] = useState({
    id: userId || 'user123',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    bio: 'Full-stack developer with 5+ years of experience in React, Node.js, and cloud technologies. I specialize in building scalable web applications and love working on challenging projects that make a real impact.',
    location: {
      city: 'New York',
      state: 'NY',
      country: 'United States'
    },
    profilePicture: '',
    isVerified: true,
    joinDate: new Date('2022-01-15'),
    lastSeen: new Date(),
    rating: {
      average: 4.8,
      count: 127
    },
    completedProjects: 89,
    responseTime: '2 hours',
    successRate: 98,
    languages: ['English', 'Spanish', 'French'],
    skills: [
      { name: 'React', level: 'Expert', endorsements: 45 },
      { name: 'Node.js', level: 'Advanced', endorsements: 38 },
      { name: 'Python', level: 'Intermediate', endorsements: 22 },
      { name: 'AWS', level: 'Advanced', endorsements: 31 },
      { name: 'MongoDB', level: 'Advanced', endorsements: 28 },
      { name: 'TypeScript', level: 'Expert', endorsements: 41 }
    ],
    portfolio: [
      {
        id: 1,
        title: 'E-commerce Platform',
        description: 'Full-stack e-commerce solution with React and Node.js, featuring real-time inventory management, payment processing, and advanced analytics.',
        image: '/api/placeholder/400/250',
        technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Redis'],
        completedDate: new Date('2023-11-15'),
        client: 'TechCorp Inc.',
        projectUrl: 'https://example-ecommerce.com',
        githubUrl: 'https://github.com/johndoe/ecommerce-platform',
        views: 1234,
        likes: 89
      },
      {
        id: 2,
        title: 'Mobile Banking App',
        description: 'Secure mobile banking application with biometric authentication, real-time transactions, and comprehensive financial analytics.',
        image: '/api/placeholder/400/250',
        technologies: ['React Native', 'Express', 'PostgreSQL', 'JWT', 'Plaid API'],
        completedDate: new Date('2023-09-20'),
        client: 'SecureBank Ltd.',
        projectUrl: 'https://example-banking.com',
        githubUrl: 'https://github.com/johndoe/mobile-banking',
        views: 987,
        likes: 156
      },
      {
        id: 3,
        title: 'Healthcare Dashboard',
        description: 'Real-time healthcare analytics dashboard for medical professionals with patient management and reporting features.',
        image: '/api/placeholder/400/250',
        technologies: ['Vue.js', 'D3.js', 'Firebase', 'Chart.js', 'WebSockets'],
        completedDate: new Date('2023-07-10'),
        client: 'MedTech Solutions',
        projectUrl: 'https://example-healthcare.com',
        githubUrl: 'https://github.com/johndoe/healthcare-dashboard',
        views: 756,
        likes: 78
      },
      {
        id: 4,
        title: 'AI-Powered Analytics Tool',
        description: 'Machine learning-powered analytics platform for business intelligence and predictive modeling.',
        image: '/api/placeholder/400/250',
        technologies: ['Python', 'TensorFlow', 'FastAPI', 'PostgreSQL', 'Docker'],
        completedDate: new Date('2023-05-15'),
        client: 'DataCorp Analytics',
        projectUrl: 'https://example-analytics.com',
        githubUrl: 'https://github.com/johndoe/ai-analytics',
        views: 2145,
        likes: 203
      }
    ],
    socialLinks: {
      website: 'https://johndoe.dev',
      linkedin: 'https://linkedin.com/in/johndoe',
      github: 'https://github.com/johndoe',
      twitter: 'https://twitter.com/johndoe'
    },
    education: [
      {
        degree: 'Master of Computer Science',
        school: 'Stanford University',
        year: '2020',
        description: 'Specialized in Machine Learning and Distributed Systems',
        gpa: '3.9/4.0'
      },
      {
        degree: 'Bachelor of Computer Science',
        school: 'MIT',
        year: '2018',
        description: 'Specialized in Software Engineering and AI',
        gpa: '3.8/4.0'
      }
    ],
    experience: [
      {
        title: 'Senior Full Stack Developer',
        company: 'Tech Innovations Inc.',
        period: '2021 - Present',
        description: 'Leading development of enterprise web applications, mentoring junior developers, and architecting scalable solutions for Fortune 500 clients.',
        achievements: [
          'Led a team of 8 developers on a $2M project',
          'Reduced application load time by 60%',
          'Implemented CI/CD pipeline that improved deployment efficiency by 80%'
        ]
      },
      {
        title: 'Full Stack Developer',
        company: 'StartupXYZ',
        period: '2019 - 2021',
        description: 'Built scalable web solutions for fintech startup, working directly with product managers and designers.',
        achievements: [
          'Developed MVP that secured $5M Series A funding',
          'Built real-time trading platform handling 10K+ concurrent users',
          'Established development best practices and coding standards'
        ]
      },
      {
        title: 'Software Engineer Intern',
        company: 'Google',
        period: 'Summer 2018',
        description: 'Worked on Google Cloud Platform infrastructure and optimization projects.',
        achievements: [
          'Optimized database queries resulting in 40% performance improvement',
          'Contributed to open-source Kubernetes tools',
          'Received return offer for full-time position'
        ]
      }
    ],
    reviews: [
      {
        id: 1,
        reviewer: 'Sarah Johnson',
        reviewerTitle: 'Product Manager at TechCorp',
        avatar: '/api/placeholder/40/40',
        rating: 5,
        comment: 'Excellent work! John delivered exactly what we needed on time and within budget. His attention to detail and communication skills are outstanding. Would definitely work with him again.',
        date: new Date('2023-11-20'),
        project: 'E-commerce Platform',
        helpful: 23
      },
      {
        id: 2,
        reviewer: 'Mike Chen',
        reviewerTitle: 'CTO at SecureBank',
        avatar: '/api/placeholder/40/40',
        rating: 5,
        comment: 'Outstanding developer with great communication skills. John went above and beyond to ensure our banking app met all security requirements. Highly recommended!',
        date: new Date('2023-10-15'),
        project: 'Mobile Banking App',
        helpful: 31
      },
      {
        id: 3,
        reviewer: 'Dr. Emily Rodriguez',
        reviewerTitle: 'Chief Medical Officer',
        avatar: '/api/placeholder/40/40',
        rating: 5,
        comment: 'John created an intuitive and powerful healthcare dashboard that has transformed how we analyze patient data. Professional, reliable, and innovative.',
        date: new Date('2023-08-05'),
        project: 'Healthcare Dashboard',
        helpful: 18
      },
      {
        id: 4,
        reviewer: 'David Kim',
        reviewerTitle: 'Data Science Director',
        avatar: '/api/placeholder/40/40',
        rating: 4,
        comment: 'Great technical skills and deep understanding of machine learning concepts. The analytics platform exceeded our expectations in terms of performance and scalability.',
        date: new Date('2023-06-12'),
        project: 'AI-Powered Analytics Tool',
        helpful: 25
      }
    ],
    certifications: [
      {
        name: 'AWS Certified Solutions Architect',
        issuer: 'Amazon Web Services',
        date: new Date('2023-03-15'),
        credentialId: 'AWS-SAA-C02-12345'
      },
      {
        name: 'Google Cloud Professional Developer',
        issuer: 'Google Cloud',
        date: new Date('2022-11-20'),
        credentialId: 'GCP-PD-67890'
      },
      {
        name: 'Certified Kubernetes Administrator',
        issuer: 'Cloud Native Computing Foundation',
        date: new Date('2022-08-10'),
        credentialId: 'CKA-2022-54321'
      }
    ],
    achievements: [
      {
        title: 'Top Rated Developer',
        description: 'Maintained 4.8+ rating for 2 consecutive years',
        icon: <Star />,
        date: new Date('2023-12-01')
      },
      {
        title: '100 Projects Milestone',
        description: 'Successfully completed 100+ projects',
        icon: <EmojiEvents />,
        date: new Date('2023-10-15')
      },
      {
        title: 'Quick Responder',
        description: 'Responds to messages within 2 hours',
        icon: <TrendingUp />,
        date: new Date('2023-09-01')
      }
    ]
  });

  const showNotification = (message, severity = 'success') => {
    setNotification({ open: true, message, severity });
  };

  const closeNotification = () => {
    setNotification({ ...notification, open: false });
  };

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const handleSkillEndorse = (skillName) => {
    setUserData(prev => ({
      ...prev,
      skills: prev.skills.map(skill =>
        skill.name === skillName
          ? { ...skill, endorsements: skill.endorsements + 1 }
          : skill
      )
    }));
    showNotification(`Endorsed ${skillName}!`);
  };

  const handleProjectLike = (projectId) => {
    setUserData(prev => ({
      ...prev,
      portfolio: prev.portfolio.map(project =>
        project.id === projectId
          ? { ...project, likes: project.likes + 1 }
          : project
      )
    }));
    showNotification('Project liked!');
  };

  const tabs = [
    { label: 'Overview', icon: <Person /> },
    { label: 'Portfolio', icon: <Work /> },
    { label: 'Reviews', icon: <Star /> },
    { label: 'About', icon: <Info /> }
  ];

  // Overview Tab
  const renderOverview = () => (
    <Grid container spacing={3}>
      {/* Profile Header */}
      <Grid item xs={12}>
        <Card>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 3, mb: 3 }}>
              <Badge
                overlap="circular"
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                badgeContent={
                  userData.isVerified && (
                    <Verified sx={{ color: 'success.main', fontSize: 24 }} />
                  )
                }
              >
                <Avatar
                  src={userData.profilePicture}
                  sx={{ width: 120, height: 120 }}
                >
                  {userData.firstName[0]}{userData.lastName[0]}
                </Avatar>
              </Badge>
              <Box sx={{ flex: 1 }}>
                <Typography variant="h4" gutterBottom>
                  {userData.firstName} {userData.lastName}
                  {userData.isVerified && (
                    <Verified sx={{ ml: 1, color: 'success.main' }} />
                  )}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
                  <Rating value={userData.rating.average} readOnly precision={0.1} />
                  <Typography variant="body2" color="text.secondary">
                    {userData.rating.average} ({userData.rating.count} reviews)
                  </Typography>
                </Box>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
                  {userData.bio}
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 2 }}>
                  <Chip icon={<LocationOn />} label={`${userData.location.city}, ${userData.location.state}`} />
                  <Chip icon={<Work />} label={`${userData.completedProjects} projects`} />
                  <Chip icon={<Star />} label={`${userData.rating.average} rating`} />
                  <Chip icon={<TrendingUp />} label={`${userData.successRate}% success rate`} />
                </Box>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  {userData.socialLinks.website && (
                    <IconButton component={MuiLink} href={userData.socialLinks.website} target="_blank">
                      <LinkIcon />
                    </IconButton>
                  )}
                  {userData.socialLinks.linkedin && (
                    <IconButton component={MuiLink} href={userData.socialLinks.linkedin} target="_blank">
                      <LinkedIn />
                    </IconButton>
                  )}
                  {userData.socialLinks.github && (
                    <IconButton component={MuiLink} href={userData.socialLinks.github} target="_blank">
                      <GitHub />
                    </IconButton>
                  )}
                  {userData.socialLinks.twitter && (
                    <IconButton component={MuiLink} href={userData.socialLinks.twitter} target="_blank">
                      <Twitter />
                    </IconButton>
                  )}
                </Box>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {/* Quick Stats */}
      <Grid item xs={12}>
        <Grid container spacing={2}>
          <Grid item xs={6} md={3}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="h4" color="primary">{userData.completedProjects}</Typography>
                <Typography variant="body2" color="text.secondary">Projects Completed</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6} md={3}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="h4" color="primary">{userData.rating.average}</Typography>
                <Typography variant="body2" color="text.secondary">Average Rating</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6} md={3}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="h4" color="primary">{userData.responseTime}</Typography>
                <Typography variant="body2" color="text.secondary">Response Time</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6} md={3}>
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="h4" color="primary">{userData.successRate}%</Typography>
                <Typography variant="body2" color="text.secondary">Success Rate</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Grid>

      {/* Skills & Achievements */}
      <Grid item xs={12} md={8}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>Skills & Expertise</Typography>
            {userData.skills.map((skill, index) => (
              <Box key={index} sx={{ mb: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography variant="body2" fontWeight={600}>{skill.name}</Typography>
                    <Chip label={skill.level} size="small" color="primary" variant="outlined" />
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography variant="body2" color="text.secondary">
                      {skill.endorsements} endorsements
                    </Typography>
                    <Button
                      size="small"
                      variant="outlined"
                      onClick={() => handleSkillEndorse(skill.name)}
                      startIcon={<ThumbUp />}
                    >
                      Endorse
                    </Button>
                  </Box>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={skill.level === 'Expert' ? 95 : skill.level === 'Advanced' ? 80 : 60}
                  sx={{ height: 8, borderRadius: 4 }}
                />
              </Box>
            ))}
          </CardContent>
        </Card>
      </Grid>

      {/* Achievements */}
      <Grid item xs={12} md={4}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>Achievements</Typography>
            {userData.achievements.map((achievement, index) => (
              <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <Box sx={{ color: 'primary.main' }}>
                  {achievement.icon}
                </Box>
                <Box>
                  <Typography variant="subtitle2" fontWeight={600}>
                    {achievement.title}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {achievement.description}
                  </Typography>
                </Box>
              </Box>
            ))}
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );

  // Portfolio Tab
  const renderPortfolio = () => (
    <Grid container spacing={3}>
      {userData.portfolio.map((project) => (
        <Grid item xs={12} md={6} key={project.id}>
          <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <CardMedia
              component="img"
              height="200"
              image={project.image}
              alt={project.title}
            />
            <CardContent sx={{ flex: 1 }}>
              <Typography variant="h6" gutterBottom>{project.title}</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                {project.description}
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2 }}>
                {project.technologies.map((tech) => (
                  <Chip key={tech} label={tech} size="small" variant="outlined" />
                ))}
              </Box>
              <Typography variant="caption" color="text.disabled" sx={{ display: 'block', mb: 1 }}>
                Client: {project.client}
              </Typography>
              <Typography variant="caption" color="text.disabled" sx={{ display: 'block', mb: 2 }}>
                Completed: {project.completedDate.toLocaleDateString()}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <Visibility sx={{ fontSize: 16 }} />
                  <Typography variant="caption">{project.views}</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <ThumbUp sx={{ fontSize: 16 }} />
                  <Typography variant="caption">{project.likes}</Typography>
                </Box>
              </Box>
            </CardContent>
            <CardActions sx={{ justifyContent: 'space-between', px: 2, pb: 2 }}>
              <Box>
                <Button
                  size="small"
                  startIcon={<ThumbUp />}
                  onClick={() => handleProjectLike(project.id)}
                >
                  Like
                </Button>
                <IconButton size="small">
                  <Share />
                </IconButton>
              </Box>
              <Box>
                {project.projectUrl && (
                  <Button
                    size="small"
                    component={MuiLink}
                    href={project.projectUrl}
                    target="_blank"
                    startIcon={<LinkIcon />}
                  >
                    View
                  </Button>
                )}
                {project.githubUrl && (
                  <IconButton
                    component={MuiLink}
                    href={project.githubUrl}
                    target="_blank"
                    size="small"
                  >
                    <GitHub />
                  </IconButton>
                )}
              </Box>
            </CardActions>
          </Card>
        </Grid>
      ))}
    </Grid>
  );

  // Reviews Tab
  const renderReviews = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Card>
          <CardContent>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
              <Rating value={userData.rating.average} readOnly precision={0.1} size="large" />
              <Box>
                <Typography variant="h5">{userData.rating.average} out of 5</Typography>
                <Typography variant="body2" color="text.secondary">
                  Based on {userData.rating.count} reviews
                </Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Grid>

      {userData.reviews.map((review) => (
        <Grid item xs={12} key={review.id}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, mb: 2 }}>
                <Avatar src={review.avatar}>{review.reviewer[0]}</Avatar>
                <Box sx={{ flex: 1 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                    <Box>
                      <Typography variant="subtitle1" fontWeight={600}>
                        {review.reviewer}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {review.reviewerTitle}
                      </Typography>
                    </Box>
                    <Chip label={review.project} size="small" variant="outlined" />
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <Rating value={review.rating} readOnly size="small" />
                    <Typography variant="caption" color="text.secondary">
                      {review.date.toLocaleDateString()}
                    </Typography>
                  </Box>
                  <Typography variant="body2" sx={{ mb: 2 }}>
                    {review.comment}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Button size="small" startIcon={<ThumbUp />}>
                      Helpful ({review.helpful})
                    </Button>
                    <IconButton size="small">
                      <Comment />
                    </IconButton>
                  </Box>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );

  // About Tab
  const renderAbout = () => (
    <Grid container spacing={3}>
      {/* Experience */}
      <Grid item xs={12} md={8}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <BusinessCenter /> Professional Experience
            </Typography>
            {userData.experience.map((exp, index) => (
              <Box key={index} sx={{ mb: 3 }}>
                <Typography variant="h6" fontWeight={600}>{exp.title}</Typography>
                <Typography variant="subtitle1" color="primary">{exp.company}</Typography>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
                  <CalendarToday sx={{ fontSize: 14 }} />
                  {exp.period}
                </Typography>
                <Typography variant="body2" sx={{ mb: 2 }}>{exp.description}</Typography>
                {exp.achievements && (
                  <Box>
                    <Typography variant="subtitle2" sx={{ mb: 1 }}>Key Achievements:</Typography>
                    <List dense>
                      {exp.achievements.map((achievement, idx) => (
                        <ListItem key={idx} sx={{ py: 0.5 }}>
                          <ListItemIcon sx={{ minWidth: 20 }}>
                            <Star sx={{ fontSize: 16, color: 'primary.main' }} />
                          </ListItemIcon>
                          <ListItemText primary={achievement} />
                        </ListItem>
                      ))}
                    </List>
                  </Box>
                )}
                {index < userData.experience.length - 1 && <Divider sx={{ mt: 2 }} />}
              </Box>
            ))}
          </CardContent>
        </Card>
      </Grid>

      {/* Education & Certifications */}
      <Grid item xs={12} md={4}>
        {/* Education */}
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <School /> Education
            </Typography>
            {userData.education.map((edu, index) => (
              <Box key={index} sx={{ mb: 2 }}>
                <Typography variant="subtitle1" fontWeight={600}>{edu.degree}</Typography>
                <Typography variant="body2" color="primary">{edu.school}</Typography>
                <Typography variant="caption" color="text.secondary">
                  Class of {edu.year} • GPA: {edu.gpa}
                </Typography>
                <Typography variant="body2" sx={{ mt: 1 }}>{edu.description}</Typography>
                {index < userData.education.length - 1 && <Divider sx={{ mt: 2 }} />}
              </Box>
            ))}
          </CardContent>
        </Card>

        {/* Certifications */}
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <EmojiEvents /> Certifications
            </Typography>
            {userData.certifications.map((cert, index) => (
              <Box key={index} sx={{ mb: 2 }}>
                <Typography variant="subtitle2" fontWeight={600}>{cert.name}</Typography>
                <Typography variant="body2" color="primary">{cert.issuer}</Typography>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                  Issued: {cert.date.toLocaleDateString()}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  ID: {cert.credentialId}
                </Typography>
                {index < userData.certifications.length - 1 && <Divider sx={{ mt: 2 }} />}
              </Box>
            ))}
          </CardContent>
        </Card>
      </Grid>

      {/* Languages */}
      <Grid item xs={12}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Language /> Languages
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              {userData.languages.map((language) => (
                <Chip key={language} label={language} variant="outlined" />
              ))}
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Typography
            variant="h3"
            component="h1"
            sx={{
              fontWeight: 700,
              background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 1,
            }}
          >
            Developer Profile
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Showcasing skills, experience, and achievements
          </Typography>
        </Box>

        <Paper elevation={3} sx={{ borderRadius: 3 }}>
          <Tabs
            value={activeTab}
            onChange={handleTabChange}
            variant="fullWidth"
            sx={{ borderBottom: 1, borderColor: 'divider' }}
          >
            {tabs.map((tab, index) => (
              <Tab
                key={index}
                icon={tab.icon}
                label={tab.label}
                iconPosition="start"
                sx={{ minHeight: 72 }}
              />
            ))}
          </Tabs>

          <Box sx={{ p: 3 }}>
            {activeTab === 0 && renderOverview()}
            {activeTab === 1 && renderPortfolio()}
            {activeTab === 2 && renderReviews()}
            {activeTab === 3 && renderAbout()}
          </Box>
        </Paper>

        {/* Notification Snackbar */}
        <Snackbar
          open={notification.open}
          autoHideDuration={6000}
          onClose={closeNotification}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
          <Alert 
            onClose={closeNotification} 
            severity={notification.severity} 
            sx={{ width: '100%' }}
          >
            {notification.message}
          </Alert>
        </Snackbar>
      </motion.div>
    </Container>
  );
};

export default ProfilePage;

