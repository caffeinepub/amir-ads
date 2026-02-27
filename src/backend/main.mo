import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import Array "mo:core/Array";
import Time "mo:core/Time";
import Iter "mo:core/Iter";

actor {
  type BookingRequest = {
    name : Text;
    email : Text;
    phone : Text;
    message : Text;
    timestamp : Int;
  };

  type CaseStudy = {
    id : Nat;
    clientName : Text;
    industry : Text;
    problem : Text;
    strategy : Text;
    result : Text;
    roasMultiplier : Text;
    revenueIncrease : Text;
  };

  type Testimonial = {
    id : Nat;
    clientName : Text;
    clientTitle : Text;
    quote : Text;
    imageUrl : Text;
  };

  let bookingRequests = Map.empty<Nat, BookingRequest>();
  let caseStudies = Map.empty<Nat, CaseStudy>();
  let testimonials = Map.empty<Nat, Testimonial>();

  var bookingIdCounter = 0;
  var caseStudyIdCounter = 3;
  var testimonialIdCounter = 3;

  // Initialize with 3 case studies
  let initialCaseStudies : [CaseStudy] = [
    {
      id = 0;
      clientName = "Karachi Spice House";
      industry = "Restaurant";
      problem = "Struggling to get online orders for Pakistani food during COVID-19.";
      strategy = "Ran targeted Facebook Ads to foodies in Karachi, highlighting home delivery and safety measures.";
      result = "Increased online orders by 340% in 2 months.";
      roasMultiplier = "4.3x";
      revenueIncrease = "PKR 1.5 million";
    },
    {
      id = 1;
      clientName = "Alpha Fashion";
      industry = "E-commerce";
      problem = "High website traffic but low conversion rate.";
      strategy = "Launched Facebook retargeting ads for cart abandoners and Lookalike Audiences.";
      result = "Tripled conversion rate and boosted sales.";
      roasMultiplier = "6.1x";
      revenueIncrease = "PKR 3.2 million";
    },
    {
      id = 2;
      clientName = "Lahore Fitness Studio";
      industry = "Fitness";
      problem = "New gym struggling to get memberships post-pandemic.";
      strategy = "Created Facebook video ads targeting health-conscious Pakistanis.";
      result = "Doubled gym memberships in 6 weeks.";
      roasMultiplier = "3.7x";
      revenueIncrease = "PKR 800,000";
    },
  ];

  // Initialize with 3 testimonials
  let initialTestimonials : [Testimonial] = [
    {
      id = 0;
      clientName = "Ali Khan";
      clientTitle = "Owner, Karachi Spice House";
      quote = "Amir Ads helped us thrive during tough times. Our business is booming thanks to their expertise!";
      imageUrl = "https://amirads.com/images/client1.jpg";
    },
    {
      id = 1;
      clientName = "Fatima Rizvi";
      clientTitle = "Marketing Manager, Alpha Fashion";
      quote = "The Facebook Ads campaigns they created were game-changers for our online store. Highly recommend!";
      imageUrl = "https://amirads.com/images/client2.jpg";
    },
    {
      id = 2;
      clientName = "Usman Sheikh";
      clientTitle = "Founder, Lahore Fitness Studio";
      quote = "I can't thank Amir Ads enough. Their digital marketing strategies took us to the next level!";
      imageUrl = "https://amirads.com/images/client3.jpg";
    },
  ];

  public shared ({ caller }) func submitBookingRequest(name : Text, email : Text, phone : Text, message : Text) : async () {
    let bookingRequest : BookingRequest = {
      name;
      email;
      phone;
      message;
      timestamp = Time.now();
    };
    bookingRequests.add(bookingIdCounter, bookingRequest);
    bookingIdCounter += 1;
  };

  public query ({ caller }) func getBookingRequests() : async [BookingRequest] {
    bookingRequests.values().toArray();
  };

  public query ({ caller }) func getCaseStudies() : async [CaseStudy] {
    let dynamicCaseStudies = caseStudies.values().toArray().values();
    let allCaseStudies = initialCaseStudies.values().concat(dynamicCaseStudies);
    allCaseStudies.toArray();
  };

  public query ({ caller }) func getTestimonials() : async [Testimonial] {
    let dynamicTestimonials = testimonials.values().toArray().values();
    let allTestimonials = initialTestimonials.values().concat(dynamicTestimonials);
    allTestimonials.toArray();
  };

  public shared ({ caller }) func addCaseStudy(clientName : Text, industry : Text, problem : Text, strategy : Text, result : Text, roasMultiplier : Text, revenueIncrease : Text) : async () {
    let caseStudy : CaseStudy = {
      id = caseStudyIdCounter;
      clientName;
      industry;
      problem;
      strategy;
      result;
      roasMultiplier;
      revenueIncrease;
    };
    caseStudies.add(caseStudyIdCounter, caseStudy);
    caseStudyIdCounter += 1;
  };

  public shared ({ caller }) func addTestimonial(clientName : Text, clientTitle : Text, quote : Text, imageUrl : Text) : async () {
    let testimonial : Testimonial = {
      id = testimonialIdCounter;
      clientName;
      clientTitle;
      quote;
      imageUrl;
    };
    testimonials.add(testimonialIdCounter, testimonial);
    testimonialIdCounter += 1;
  };
};
