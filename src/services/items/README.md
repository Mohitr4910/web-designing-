# Services folder

Har folder = header "Services" menu ka ek column.

    items/technology/  -> "Technology" column (abhi ke saare pages yahi hain)
    items/industry/    -> "Industry" column (page daalte hi menu me dikhega)
    items/healthcare/  -> naya folder banao, naya column "Healthcare" apne aap ban jayega

Page add karna: folder me ek .jsx file banao (template: ../NEW_SERVICE_TEMPLATE.jsx).
File ka naam hi URL hai: `web-development-in-bhopal.jsx` -> /services/web-development-in-bhopal/ (folder URL me nahi aata).
Column ka naam folder ke naam se banta hai; badalna ho to folder me `_folder.js`:

    export default { title: 'Healthcare Websites', order: 3 };

Khali folder ka column menu me nahi dikhta. Same file-naam do folders me mat rakhna (URL clash hoga).
Page, header menu, services listing, footer aur sitemap me apne aap aa jayega.
