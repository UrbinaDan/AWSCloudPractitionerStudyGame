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
    text: "What does AWS stand for?",
    options: ["Amazon Web Solutions", "Amazon Web Services", "Automated Web Services", "Advanced Web Storage"],
    correctAnswer: "Amazon Web Services",
    explanation: "AWS stands for Amazon Web Services, a comprehensive and broadly adopted cloud platform.",
    category: "Cloud Concepts",
    difficulty: "Easy",
    points: 100,
    level: 1
  },
  {
    text: "What is cloud computing?",
    options: ["Running hardware locally", "The on-demand delivery of IT resources over the internet", "A type of weather prediction software", "A single massive server database"],
    correctAnswer: "The on-demand delivery of IT resources over the internet",
    explanation: "Cloud computing is the on-demand delivery of IT resources over the Internet with pay-as-you-go pricing.",
    category: "Cloud Concepts",
    difficulty: "Easy",
    points: 100,
    level: 1
  },
  {
    text: "Which pricing model allows you to pay only for the individual services you need, for as long as you use them?",
    options: ["Upfront commitment pricing", "Pay-as-you-go pricing", "Flat-rate pricing", "Capital expenditure model"],
    correctAnswer: "Pay-as-you-go pricing",
    explanation: "AWS offers a pay-as-you-go approach for pricing for the vast majority of cloud services.",
    category: "Cloud Concepts",
    difficulty: "Easy",
    points: 100,
    level: 1
  },
  {
    text: "What is an AWS Region?",
    options: ["A single data center", "A physical location in the world with multiple Availability Zones", "A logical grouping of users", "A global content delivery network"],
    correctAnswer: "A physical location in the world with multiple Availability Zones",
    explanation: "An AWS Region is a geographical location containing multiple isolated and physically separate Availability Zones.",
    category: "Cloud Concepts",
    difficulty: "Easy",
    points: 100,
    level: 1
  },
  {
    text: "What makes up an Availability Zone?",
    options: ["One or more discrete data centers with redundant power, networking, and connectivity", "A single server rack", "Multiple AWS Regions", "A group of edge locations"],
    correctAnswer: "One or more discrete data centers with redundant power, networking, and connectivity",
    explanation: "An Availability Zone consists of one or more discrete data centers, each with redundant power, networking, and connectivity.",
    category: "Cloud Concepts",
    difficulty: "Medium",
    points: 100,
    level: 1
  },
  {
    text: "Which of the following describes Platform as a Service (PaaS)?",
    options: ["You manage the underlying infrastructure and OS", "You only manage applications and data", "You just consume a web-based email client", "You manage the physical servers"],
    correctAnswer: "You only manage applications and data",
    explanation: "With PaaS, the cloud provider manages the infrastructure and operating systems, leaving you to focus on applications and data.",
    category: "Cloud Concepts",
    difficulty: "Medium",
    points: 100,
    level: 1
  },
  {
    text: "How does the cloud improve business agility?",
    options: ["By requiring long-term hardware contracts", "By limiting the types of software you can run", "By allowing you to quickly spin up resources as you need them", "By restricting access to specific geographic regions"],
    correctAnswer: "By allowing you to quickly spin up resources as you need them",
    explanation: "Agility in the cloud means IT resources are a click away, which reduces the time to make those resources available to developers from weeks to just minutes.",
    category: "Cloud Concepts",
    difficulty: "Easy",
    points: 100,
    level: 1
  },
  {
    text: "According to AWS, what is their highest priority?",
    options: ["Cost reduction", "Speed of deployment", "Security", "Adding new features"],
    correctAnswer: "Security",
    explanation: "AWS states that security is their 'Job Zero', or highest priority.",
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
  {
    text: "What does Amazon EC2 stand for?",
    options: ["Elastic Computer Capacity", "Elastic Compute Cloud", "Enterprise Cloud Computing", "Elastic Container Control"],
    correctAnswer: "Elastic Compute Cloud",
    explanation: "EC2 stands for Elastic Compute Cloud, providing scalable computing capacity in the AWS cloud.",
    category: "Core Services",
    difficulty: "Easy",
    points: 100,
    level: 2
  },
  {
    text: "What type of storage is provided by Amazon Elastic Block Store (EBS)?",
    options: ["Object storage", "File storage", "Block storage", "Archive storage"],
    correctAnswer: "Block storage",
    explanation: "Amazon EBS provides block level storage volumes for use with EC2 instances.",
    category: "Core Services",
    difficulty: "Easy",
    points: 100,
    level: 2
  },
  {
    text: "What is an AMI?",
    options: ["Amazon Managed Instance", "Amazon Machine Image", "Automated Machine Interface", "AWS Migration Identifier"],
    correctAnswer: "Amazon Machine Image",
    explanation: "An Amazon Machine Image (AMI) provides the information required to launch an instance.",
    category: "Core Services",
    difficulty: "Medium",
    points: 100,
    level: 2
  },
  {
    text: "Which service automatically distributes incoming application traffic across multiple targets?",
    options: ["Auto Scaling", "Amazon Route 53", "Elastic Load Balancing", "AWS Global Accelerator"],
    correctAnswer: "Elastic Load Balancing",
    explanation: "Elastic Load Balancing (ELB) automatically distributes incoming traffic across multiple targets, such as EC2 instances.",
    category: "Core Services",
    difficulty: "Easy",
    points: 100,
    level: 2
  },
  {
    text: "What is the primary function of AWS Auto Scaling?",
    options: ["Automatically configuring firewalls", "Automatically adjusting capacity to maintain steady, predictable performance", "Automatically backing up databases", "Automatically migrating code to production"],
    correctAnswer: "Automatically adjusting capacity to maintain steady, predictable performance",
    explanation: "AWS Auto Scaling monitors your applications and automatically adjusts capacity to maintain steady, predictable performance at the lowest possible cost.",
    category: "Core Services",
    difficulty: "Medium",
    points: 100,
    level: 2
  },
  {
    text: "What is an EC2 Launch Template?",
    options: ["A script that stops EC2 instances", "A template containing configuration information to launch an instance", "A dashboard for viewing EC2 billing", "A security group configuration rule"],
    correctAnswer: "A template containing configuration information to launch an instance",
    explanation: "A launch template specifies instance configuration information, including the AMI ID, instance type, and network settings.",
    category: "Core Services",
    difficulty: "Medium",
    points: 100,
    level: 2
  },
  {
    text: "Which service allows you to use programming languages or a simple text file to model and provision all the resources needed for your applications?",
    options: ["AWS CloudFormation", "AWS OpsWorks", "AWS Elastic Beanstalk", "AWS Config"],
    correctAnswer: "AWS CloudFormation",
    explanation: "AWS CloudFormation gives you an easy way to model a collection of related AWS and third-party resources, provision them quickly and consistently.",
    category: "Core Services",
    difficulty: "Medium",
    points: 100,
    level: 2
  },
  {
    text: "Which data format is commonly used to write AWS CloudFormation templates?",
    options: ["XML and HTML", "JSON and YAML", "CSV and TSV", "Python and Bash"],
    correctAnswer: "JSON and YAML",
    explanation: "AWS CloudFormation templates are formatted as JSON or YAML files.",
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
  {
    text: "According to the AWS Shared Responsibility Model, who is responsible for the security 'IN' the cloud?",
    options: ["AWS", "The Customer", "Third-party auditors", "ISPs"],
    correctAnswer: "The Customer",
    explanation: "While AWS is responsible for security 'OF' the cloud, the customer is responsible for security 'IN' the cloud (e.g., their data, OS, firewall config).",
    category: "Security",
    difficulty: "Medium",
    points: 100,
    level: 3
  },
  {
    text: "What does IAM stand for?",
    options: ["Internal Access Management", "Identity and Access Management", "Internet Assigned Machines", "Integrated Account Monitoring"],
    correctAnswer: "Identity and Access Management",
    explanation: "IAM stands for AWS Identity and Access Management.",
    category: "Security",
    difficulty: "Easy",
    points: 100,
    level: 3
  },
  {
    text: "Which managed DDoS protection service is available automatically to all AWS customers at no extra charge?",
    options: ["AWS WAF", "Amazon GuardDuty", "AWS Shield Standard", "AWS Macie"],
    correctAnswer: "AWS Shield Standard",
    explanation: "AWS Shield Standard defends against most common, frequently occurring network and transport layer DDoS attacks that target your web site or applications.",
    category: "Security",
    difficulty: "Medium",
    points: 100,
    level: 3
  },
  {
    text: "Which service provides intelligent threat detection and continuous monitoring to protect your AWS accounts and workloads?",
    options: ["Amazon GuardDuty", "AWS Shield", "AWS WAF", "AWS IAM"],
    correctAnswer: "Amazon GuardDuty",
    explanation: "Amazon GuardDuty is a threat detection service that continuously monitors for malicious activity and unauthorized behavior.",
    category: "Security",
    difficulty: "Hard",
    points: 100,
    level: 3
  },
  {
    text: "Which AWS service makes it easy for you to create and manage cryptographic keys and control their use?",
    options: ["AWS Secrets Manager", "AWS KMS", "AWS Certificate Manager", "AWS Shield"],
    correctAnswer: "AWS KMS",
    explanation: "AWS Key Management Service (KMS) lets you create, manage, and control cryptographic keys across your applications.",
    category: "Security",
    difficulty: "Medium",
    points: 100,
    level: 3
  },
  {
    text: "Which service allows you to request temporary, limited-privilege credentials for AWS?",
    options: ["AWS STS", "AWS IAM", "AWS Cognito", "AWS Single Sign-On"],
    correctAnswer: "AWS STS",
    explanation: "AWS Security Token Service (STS) is a web service that enables you to request temporary, limited-privilege credentials.",
    category: "Security",
    difficulty: "Hard",
    points: 100,
    level: 3
  },
  {
    text: "Which service lets you add user sign-up, sign-in, and access control to your web and mobile apps quickly?",
    options: ["AWS IAM", "Amazon Cognito", "AWS Directory Service", "AWS SSO"],
    correctAnswer: "Amazon Cognito",
    explanation: "Amazon Cognito provides authentication, authorization, and user management for web and mobile apps.",
    category: "Security",
    difficulty: "Medium",
    points: 100,
    level: 3
  },
  {
    text: "Which AWS service centrally manages access to multiple AWS accounts and business applications?",
    options: ["AWS Organizations", "AWS IAM", "AWS SSO (IAM Identity Center)", "AWS Directory Service"],
    correctAnswer: "AWS SSO (IAM Identity Center)",
    explanation: "AWS Single Sign-On (now AWS IAM Identity Center) helps you centrally manage SSO access to all of your AWS accounts and cloud applications.",
    category: "Security",
    difficulty: "Hard",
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
    text: "Which service provides a virtual network dedicated to your AWS account?",
    options: ["Amazon VPC", "AWS Direct Connect", "AWS VPN", "Amazon Route 53"],
    correctAnswer: "Amazon VPC",
    explanation: "Amazon VPC (Virtual Private Cloud) lets you provision a logically isolated section of the AWS Cloud.",
    category: "Networking",
    difficulty: "Easy",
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
    text: "What is an Internet Gateway?",
    options: ["A VPC component that allows communication between your VPC and the internet", "A type of firewall", "A VPN connection", "A private link"],
    correctAnswer: "A VPC component that allows communication between your VPC and the internet",
    explanation: "An internet gateway is a horizontally scaled, redundant, and highly available VPC component that allows communication between your VPC and the internet.",
    category: "Networking",
    difficulty: "Medium",
    points: 100,
    level: 4
  },
  {
    text: "What determines where network traffic from your subnet or gateway is directed?",
    options: ["Security Group", "NACL", "Route Table", "Internet Gateway"],
    correctAnswer: "Route Table",
    explanation: "A route table contains a set of rules, called routes, that are used to determine where network traffic from your subnet or gateway is directed.",
    category: "Networking",
    difficulty: "Medium",
    points: 100,
    level: 4
  },
  {
    text: "Which VPC component enables instances in a private subnet to connect to the internet while preventing the internet from initiating a connection to those instances?",
    options: ["Internet Gateway", "NAT Gateway", "Virtual Private Gateway", "Egress-Only Internet Gateway"],
    correctAnswer: "NAT Gateway",
    explanation: "A NAT Gateway enables instances in a private subnet to connect to the internet but prevents the internet from initiating connections with those instances.",
    category: "Networking",
    difficulty: "Hard",
    points: 100,
    level: 4
  },
  {
    text: "What is a key difference between Security Groups and Network ACLs (NACLs)?",
    options: ["Security Groups are stateless, NACLs are stateful", "Security Groups operate at the subnet level, NACLs at the instance level", "Security Groups are stateful, NACLs are stateless", "Security Groups deny traffic by default, NACLs allow all traffic by default"],
    correctAnswer: "Security Groups are stateful, NACLs are stateless",
    explanation: "Security Groups are stateful (return traffic is automatically allowed), while NACLs are stateless (return traffic must be explicitly allowed by rules).",
    category: "Networking",
    difficulty: "Hard",
    points: 100,
    level: 4
  },
  {
    text: "What is the primary purpose of a Bastion Host?",
    options: ["To host web applications", "To securely access instances in a private subnet", "To store backup data", "To balance network load"],
    correctAnswer: "To securely access instances in a private subnet",
    explanation: "A bastion host acts as a gateway to allow access (like SSH or RDP) to instances located in a private subnet from an external network.",
    category: "Networking",
    difficulty: "Medium",
    points: 100,
    level: 4
  },
  {
    text: "How can resources in a private subnet securely access the internet without having a public IP address?",
    options: ["By using an Internet Gateway", "By using a NAT Gateway placed in a public subnet", "By using a Route Table only", "By disabling the Security Group"],
    correctAnswer: "By using a NAT Gateway placed in a public subnet",
    explanation: "Private subnets route their internet-bound traffic to a NAT Gateway in a public subnet, which then translates the traffic and sends it to the Internet Gateway.",
    category: "Networking",
    difficulty: "Medium",
    points: 100,
    level: 4
  },

  // Level 5: Storage, Databases, Architecture, and Monitoring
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
    text: "Which service provides scalable file storage for use with Amazon EC2 instances?",
    options: ["Amazon EFS", "Amazon EBS", "Amazon S3", "Amazon Glacier"],
    correctAnswer: "Amazon EFS",
    explanation: "Amazon Elastic File System (Amazon EFS) provides a simple, scalable, fully managed elastic NFS file system.",
    category: "Storage",
    difficulty: "Medium",
    points: 100,
    level: 5
  },
  {
    text: "Which free tool allows you to estimate the cost of AWS services for your use cases based on expected usage?",
    options: ["AWS Cost Explorer", "AWS Pricing Calculator", "AWS Budgets", "AWS Trusted Advisor"],
    correctAnswer: "AWS Pricing Calculator",
    explanation: "The AWS Pricing Calculator lets you explore AWS services and create an estimate for the cost of your use cases.",
    category: "Architecture",
    difficulty: "Easy",
    points: 100,
    level: 5
  },
  {
    text: "What is the primary benefit of purchasing Reserved Instances over On-Demand instances?",
    options: ["Better CPU performance", "Higher network bandwidth", "Significant discount on the hourly charge", "Free EBS storage"],
    correctAnswer: "Significant discount on the hourly charge",
    explanation: "Reserved Instances provide you with a significant discount (up to 72%) compared to On-Demand instance pricing.",
    category: "Architecture",
    difficulty: "Medium",
    points: 100,
    level: 5
  },
  {
    text: "Which concept involves designing your systems to withstand failure and remain functional?",
    options: ["Cost optimization", "High availability", "Elasticity", "Scalability"],
    correctAnswer: "High availability",
    explanation: "High availability means a system is continuously operational for a desirably long length of time, minimizing downtime.",
    category: "Architecture",
    difficulty: "Medium",
    points: 100,
    level: 5
  },
  {
    text: "Why is deploying an application across multiple Availability Zones considered a best practice?",
    options: ["It reduces the latency for end-users", "It increases reliability and fault tolerance", "It makes the application completely free", "It bypasses all security rules automatically"],
    correctAnswer: "It increases reliability and fault tolerance",
    explanation: "Multi-AZ deployment ensures that if one Availability Zone experiences an outage, your application can continue running from another.",
    category: "Architecture",
    difficulty: "Easy",
    points: 100,
    level: 5
  },
  {
    text: "Which service monitors your AWS resources and applications in real-time?",
    options: ["AWS CloudTrail", "AWS Config", "Amazon CloudWatch", "AWS Trusted Advisor"],
    correctAnswer: "Amazon CloudWatch",
    explanation: "Amazon CloudWatch is a monitoring and observability service that provides data and actionable insights to monitor your applications.",
    category: "Monitoring",
    difficulty: "Medium",
    points: 100,
    level: 5
  },
  {
    text: "Which service records API calls for your account and delivers log files to you, useful for governance and auditing?",
    options: ["AWS CloudTrail", "Amazon CloudWatch", "AWS Config", "Amazon Inspector"],
    correctAnswer: "AWS CloudTrail",
    explanation: "AWS CloudTrail enables governance, compliance, operational auditing, and risk auditing of your AWS account by recording API calls.",
    category: "Monitoring",
    difficulty: "Hard",
    points: 100,
    level: 5
  },
  {
    text: "Which of the following is NOT one of the six pillars of the AWS Well-Architected Framework?",
    options: ["Operational Excellence", "Security", "Cost Optimization", "Global Expansion"],
    correctAnswer: "Global Expansion",
    explanation: "The six pillars are Operational Excellence, Security, Reliability, Performance Efficiency, Cost Optimization, and Sustainability.",
    category: "Architecture",
    difficulty: "Hard",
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
