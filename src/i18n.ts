// Landing page copy in English and Tamil. Tamil terms follow DSA's Tamil criteria
// document (சுற்றாடல், மட்டக்களப்பு மாநகர சபை, பசுமை வணிக விருதுகள்).
export type Lang = 'en' | 'ta'

export const COPY = {
  en: {
    toggleTo: 'தமிழ்',
    toggleLabel: 'தமிழில் பார்க்க',
    eyebrow: 'Batticaloa Municipal Council limits',
    titleA: 'Green Business',
    titleB: 'Awards',
    tagline: 'Celebrating Businesses. Inspiring Sustainability. Building a Greener Future!',
    lead: 'We invite all eligible businesses to showcase their commitment to environmental responsibility and sustainable business practices. Your business deserves to be recognised!',
    apply: 'Apply Now',
    closed: 'Applications closed',
    criteria: 'Rules and eligibility criteria',
    deadlineLabel: 'Application deadline',
    deadline: '31 December 2026',
    units: ['Days', 'Hours', 'Mins', 'Secs'],
    closedNote: 'Applications are now closed. Thank you for your interest!',
    feeTitle: 'No application fee',
    feeText: 'Open to every eligible business',
    langTitle: 'Apply in Tamil or English',
    langText: 'Fill in the application form in either language',
    awardTitle: 'Awards in February 2027',
    awardText: 'Category winners receive LKR 25,000',
    credits:
      'Jointly initiated by the Batticaloa Municipal Council and DreamSpace Academy, in collaboration with the Central Environmental Authority (CEA), the Industrial Development Board (IDB) in Batticaloa, and the Batticaloa District Chamber of Commerce, Industry and Agriculture, with support from Australian Volunteers in Sri Lanka.',
  },
  ta: {
    toggleTo: 'English',
    toggleLabel: 'View in English',
    eyebrow: 'மட்டக்களப்பு மாநகர சபை எல்லைக்குள்',
    titleA: 'பசுமை வணிக',
    titleB: 'விருதுகள்',
    tagline: 'வணிகங்களைக் கொண்டாடுவோம். நிலைபேற்றை ஊக்குவிப்போம். பசுமையான எதிர்காலத்தைக் கட்டியெழுப்புவோம்!',
    lead: 'சுற்றாடல் பொறுப்புணர்வு மற்றும் நிலைபேறான வணிக நடைமுறைகளில் உங்கள் அர்ப்பணிப்பை வெளிப்படுத்த, தகுதியுள்ள அனைத்து வணிக நிறுவனங்களையும் அழைக்கிறோம். உங்கள் வணிகம் அங்கீகரிக்கப்படத் தகுதியானது!',
    apply: 'இப்போதே விண்ணப்பியுங்கள்',
    closed: 'விண்ணப்பங்கள் நிறைவடைந்தன',
    criteria: 'விதிகள் மற்றும் தகுதி அளவுகோல்கள்',
    deadlineLabel: 'விண்ணப்ப இறுதித் திகதி',
    deadline: '2026 டிசம்பர் 31',
    units: ['நாட்கள்', 'மணி', 'நிமிடம்', 'விநாடி'],
    closedNote: 'விண்ணப்பங்கள் நிறைவடைந்துவிட்டன. உங்கள் ஆர்வத்திற்கு நன்றி!',
    feeTitle: 'விண்ணப்பக் கட்டணம் இல்லை',
    feeText: 'தகுதியுள்ள அனைத்து வணிகங்களும் விண்ணப்பிக்கலாம்',
    langTitle: 'தமிழ் அல்லது ஆங்கிலத்தில் விண்ணப்பிக்கலாம்',
    langText: 'விண்ணப்பப் படிவத்தை இரு மொழிகளில் எதிலும் பூர்த்திசெய்யலாம்',
    awardTitle: 'விருதுகள் 2027 பிப்ரவரியில்',
    awardText: 'பிரிவு வெற்றியாளர்களுக்கு ரூ. 25,000',
    credits:
      'மட்டக்களப்பு மாநகர சபை மற்றும் DreamSpace Academy ஆகியவற்றின் கூட்டு முயற்சியாக, மத்திய சுற்றாடல் அதிகாரசபை (CEA), மட்டக்களப்பு கைத்தொழில் அபிவிருத்திச் சபை (IDB) மற்றும் மட்டக்களப்பு மாவட்ட வர்த்தக, கைத்தொழில் மற்றும் விவசாய சம்மேளனம் ஆகியவற்றின் ஒத்துழைப்புடனும், இலங்கையிலுள்ள Australian Volunteers இன் ஆதரவுடனும் முன்னெடுக்கப்படுகிறது.',
  },
} as const
