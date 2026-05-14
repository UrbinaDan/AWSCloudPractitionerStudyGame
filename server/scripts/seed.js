const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Question = require('../models/Question');

dotenv.config();

const questions = [
  // Level 1: Cloud Concepts
  {
    text: "Which of the following is a benefit of cloud computing?",
    options: ["Increased latency", "High capital expenditure", "Trade capital expense for variable expense", "Manual software updates"],
    correctAnswer: "Trade capital expense for variable expense",
    explanation: "One of the key benefits of cloud computing is the ability to trade capital expense (upfront costs) for variable expense (pay-as-you-go).",
    category: "Cloud Concepts",
    difficulty: "Easy",
    points: 100,
    level: 1
  },
  {
    text: "What does the 'A' in the AWS Well-Architected Framework's 'RELIABILITY' pillar stand for?",
    options: ["Availability", "Agility", "Automation", "Accuracy"],
    correctAnswer: "Availability",
    explanation: "Reliability ensures a workload performs its intended function correctly and consistently when it's expected to, which includes high availability.",
    category: "Cloud Concepts",
    difficulty: "Easy",
    points: 100,
    level: 1
  },
  {
    text: "Which cloud deployment model is used by a company that runs some of its resources in its own data center and others in AWS?",
    options: ["Public cloud", "Private cloud", "Hybrid cloud", "Community cloud"],
    correctAnswer: "Hybrid cloud",
    explanation: "A hybrid cloud deployment model combines on-premises infrastructure (private cloud) with public cloud services.",
    category: "Cloud Concepts",
    difficulty: "Easy",
    points: 100,
    level: 1
  },
  {
    text: "What is the term for the ability to scale resources up and down as needed?",
    options: ["Elasticity", "Reliability", "Durability", "Availability"],
    correctAnswer: "Elasticity",
    explanation: "Elasticity is the ability to acquire resources as you need them and release them when they are no longer needed.",
    category: "Cloud Concepts",
    difficulty: "Easy",
    points: 100,
    level: 1
  },
  {
    text: "Which AWS service helps with cost management by providing recommendations to optimize your AWS environment?",
    options: ["AWS Trusted Advisor", "AWS Cost Explorer", "AWS Budgets", "AWS Config"],
    correctAnswer: "AWS Trusted Advisor",
    explanation: "AWS Trusted Advisor provides recommendations in five categories, including cost optimization.",
    category: "Cloud Concepts",
    difficulty: "Medium",
    points: 100,
    level: 1
  },
  {
    text: "Which of the following is a responsibility of AWS under the Shared Responsibility Model?",
    options: ["Patching guest OS", "Physical security of data centers", "IAM password policies", "Encrypting application data"],
    correctAnswer: "Physical security of data centers",
    explanation: "AWS is responsible for the 'Security of the Cloud', which includes physical security of the infrastructure.",
    category: "Cloud Concepts",
    difficulty: "Easy",
    points: 100,
    level: 1
  },

  // Level 2: Core AWS Services
  {
    text: "Which service is a highly available and scalable Domain Name System (DNS) web service?",
    options: ["Amazon Route 53", "Amazon VPC", "AWS Direct Connect", "Amazon CloudFront"],
    correctAnswer: "Amazon Route 53",
    explanation: "Route 53 is AWS's managed DNS service.",
    category: "Core Services",
    difficulty: "Easy",
    points: 100,
    level: 2
  },
  {
    text: "Which service allows you to run code without provisioning or managing servers?",
    options: ["Amazon EC2", "AWS Lambda", "Amazon Lightsail", "AWS Elastic Beanstalk"],
    correctAnswer: "AWS Lambda",
    explanation: "AWS Lambda is a serverless compute service that runs code in response to events.",
    category: "Core Services",
    difficulty: "Easy",
    points: 100,
    level: 2
  },
  {
    text: "What is the primary use case for Amazon S3?",
    options: ["Block storage", "Relational database", "Object storage", "Data warehouse"],
    correctAnswer: "Object storage",
    explanation: "Amazon S3 (Simple Storage Service) is an object storage service offering industry-leading scalability and data availability.",
    category: "Core Services",
    difficulty: "Easy",
    points: 100,
    level: 2
  },
  {
    text: "Which service provides a virtual network dedicated to your AWS account?",
    options: ["Amazon VPC", "AWS Direct Connect", "AWS VPN", "Amazon Route 53"],
    correctAnswer: "Amazon VPC",
    explanation: "Amazon VPC (Virtual Private Cloud) lets you provision a logically isolated section of the AWS Cloud.",
    category: "Core Services",
    difficulty: "Easy",
    points: 100,
    level: 2
  },
  {
    text: "Which EC2 instance purchase option is best for long-term, predictable workloads?",
    options: ["On-Demand", "Spot Instances", "Reserved Instances", "Dedicated Hosts"],
    correctAnswer: "Reserved Instances",
    explanation: "Reserved Instances provide a significant discount compared to On-Demand pricing and are ideal for steady-state workloads.",
    category: "Core Services",
    difficulty: "Medium",
    points: 100,
    level: 2
  },
  {
    text: "Which service is a content delivery network (CDN) that securely delivers data, videos, and applications?",
    options: ["Amazon CloudFront", "AWS Shield", "AWS WAF", "Amazon Route 53"],
    correctAnswer: "Amazon CloudFront",
    explanation: "Amazon CloudFront is a fast content delivery network (CDN) service.",
    category: "Core Services",
    difficulty: "Easy",
    points: 100,
    level: 2
  },

  // Level 3: Security and IAM
  {
    text: "What is the best practice for managing AWS root account access?",
    options: ["Share it with the team", "Use it for daily tasks", "Enable MFA and delete access keys", "Use a simple password"],
    correctAnswer: "Enable MFA and delete access keys",
    explanation: "The root user should only be used for a few specific tasks. It should have MFA enabled and access keys should be deleted.",
    category: "Security",
    difficulty: "Easy",
    points: 100,
    level: 3
  },
  {
    text: "Which service helps you protect your web applications from common web exploits?",
    options: ["AWS WAF", "AWS Shield", "Amazon Inspector", "AWS Artifact"],
    correctAnswer: "AWS WAF",
    explanation: "AWS WAF (Web Application Firewall) helps protect web applications from common web exploits like SQL injection and cross-site scripting.",
    category: "Security",
    difficulty: "Medium",
    points: 100,
    level: 3
  },
  {
    text: "What is an IAM Role?",
    options: ["A user with a password", "An entity that defines a set of permissions for making AWS service requests", "A group of users", "A billing entity"],
    correctAnswer: "An entity that defines a set of permissions for making AWS service requests",
    explanation: "An IAM role is an IAM identity that you can create in your account that has specific permissions.",
    category: "Security",
    difficulty: "Medium",
    points: 100,
    level: 3
  },
  {
    text: "Which service provides on-demand downloads of AWS security and compliance reports?",
    options: ["AWS Artifact", "AWS Shield", "AWS Trusted Advisor", "Amazon GuardDuty"],
    correctAnswer: "AWS Artifact",
    explanation: "AWS Artifact is your go-to, central resource for compliance-related information that matters to you.",
    category: "Security",
    difficulty: "Medium",
    points: 100,
    level: 3
  },
  {
    text: "Which AWS service is an automated security assessment service that helps improve the security and compliance of applications?",
    options: ["Amazon Inspector", "AWS Shield", "AWS WAF", "AWS KMS"],
    correctAnswer: "Amazon Inspector",
    explanation: "Amazon Inspector is an automated security assessment service that helps improve the security and compliance of applications deployed on AWS.",
    category: "Security",
    difficulty: "Medium",
    points: 100,
    level: 3
  },

  // Level 4: Networking
  {
    text: "Which service provides a dedicated network connection from your premises to AWS?",
    options: ["AWS Direct Connect", "AWS Site-to-Site VPN", "Amazon VPC", "AWS Client VPN"],
    correctAnswer: "AWS Direct Connect",
    explanation: "AWS Direct Connect is a cloud service solution that makes it easy to establish a dedicated network connection from your premises to AWS.",
    category: "Networking",
    difficulty: "Medium",
    points: 100,
    level: 4
  },
  {
    text: "What is a subnet?",
    options: ["A range of IP addresses in your VPC", "A global network", "A type of EC2 instance", "A database table"],
    correctAnswer: "A range of IP addresses in your VPC",
    explanation: "A subnet is a range of IP addresses in your VPC. You can launch AWS resources into a specified subnet.",
    category: "Networking",
    difficulty: "Easy",
    points: 100,
    level: 4
  },
  {
    text: "Which service automatically distributes incoming application traffic across multiple targets?",
    options: ["Elastic Load Balancing", "Amazon Route 53", "AWS Direct Connect", "Amazon CloudFront"],
    correctAnswer: "Elastic Load Balancing",
    explanation: "Elastic Load Balancing (ELB) automatically distributes incoming application traffic across multiple targets, such as Amazon EC2 instances.",
    category: "Networking",
    difficulty: "Easy",
    points: 100,
    level: 4
  },
  {
    text: "What is an Internet Gateway?",
    options: ["A VPC component that allows communication between your VPC and the internet", "A type of firewall", "A VPN connection", "A private link"],
    correctAnswer: "A VPC component that allows communication between your VPC and the internet",
    explanation: "An internet gateway is a horizontally scaled, redundant, and highly available VPC component that allows communication between your VPC and the internet.",
    category: "Networking",
    difficulty: "Medium",
    points: 100,
    level: 4
  },

  // Level 5: Storage and Databases
  {
    text: "Which database service is a fully managed NoSQL database service?",
    options: ["Amazon DynamoDB", "Amazon RDS", "Amazon Redshift", "Amazon Aurora"],
    correctAnswer: "Amazon DynamoDB",
    explanation: "Amazon DynamoDB is a key-value and document database that delivers single-digit millisecond performance at any scale.",
    category: "Databases",
    difficulty: "Easy",
    points: 100,
    level: 5
  },
  {
    text: "Which service is a fast, fully managed data warehouse that makes it simple and cost-effective to analyze all your data?",
    options: ["Amazon Redshift", "Amazon RDS", "Amazon DynamoDB", "Amazon ElastiCache"],
    correctAnswer: "Amazon Redshift",
    explanation: "Amazon Redshift is a fast, fully managed data warehouse that makes it simple and cost-effective to analyze all your data using standard SQL.",
    category: "Databases",
    difficulty: "Medium",
    points: 100,
    level: 5
  },
  {
    text: "What is the primary benefit of Amazon Aurora?",
    options: ["High performance and availability of commercial databases with the simplicity of open source", "It is a NoSQL database", "It is for cold storage", "It is an in-memory cache"],
    correctAnswer: "High performance and availability of commercial databases with the simplicity of open source",
    explanation: "Amazon Aurora is a MySQL and PostgreSQL-compatible relational database built for the cloud.",
    category: "Databases",
    difficulty: "Hard",
    points: 100,
    level: 5
  },
  {
    text: "Which storage service is best for low-cost, long-term archival storage?",
    options: ["Amazon S3 Glacier", "Amazon EFS", "Amazon EBS", "Amazon S3 Standard"],
    correctAnswer: "Amazon S3 Glacier",
    explanation: "S3 Glacier is a secure, durable, and extremely low-cost Amazon S3 storage class for data archiving and long-term backup.",
    category: "Storage",
    difficulty: "Easy",
    points: 100,
    level: 5
  },
  {
    text: "Which service provides scalable file storage for use with Amazon EC2 instances?",
    options: ["Amazon EFS", "Amazon EBS", "Amazon S3", "Amazon Glacier"],
    correctAnswer: "Amazon EFS",
    explanation: "Amazon Elastic File System (Amazon EFS) provides a simple, scalable, fully managed elastic NFS file system for use with AWS Cloud services and on-premises resources.",
    category: "Storage",
    difficulty: "Medium",
    points: 100,
    level: 5
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB for seeding');
    
    await Question.deleteMany({});
    console.log('Cleared existing questions');
    
    await Question.insertMany(questions);
    console.log('Successfully seeded 30 questions');
    
    process.exit();
  } catch (err) {
    console.error('Error seeding database:', err);
    process.exit(1);
  }
};

seedDB();
