const fs = require('fs');
const path = require('path');

const copies = [
    ['src/app/api/practice-areas', 'src/app/api/projects'],
    ['src/app/api/Leads', 'src/app/api/leads'],
    ['src/app/admin/practice-areas', 'src/app/admin/projects'],
    ['src/app/admin/Leads', 'src/app/admin/leads'],
    ['src/app/(public)/practice-areas', 'src/app/(public)/projects'],
];

for (const [oldPath, newPath] of copies) {
    const fullOld = path.join(__dirname, oldPath);
    const fullNew = path.join(__dirname, newPath);
    if (fs.existsSync(fullOld) && !fs.existsSync(fullNew)) {
        fs.cpSync(fullOld, fullNew, { recursive: true });
        console.log(`Copied ${oldPath} to ${newPath}`);
    }
}

// Copy single files
if (fs.existsSync(path.join(__dirname, 'src/components/admin/PracticeAreaEditor.tsx')) &&
    !fs.existsSync(path.join(__dirname, 'src/components/admin/ProjectEditor.tsx'))) {
    fs.copyFileSync(
        path.join(__dirname, 'src/components/admin/PracticeAreaEditor.tsx'),
        path.join(__dirname, 'src/components/admin/ProjectEditor.tsx')
    );
}

function walkSync(dir, filelist) {
    const files = fs.readdirSync(dir);
    filelist = filelist || [];
    files.forEach(file => {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            filelist = walkSync(fullPath, filelist);
        } else {
            if (fullPath.endsWith('.ts') || fullPath.endsWith('.tsx')) {
                filelist.push(fullPath);
            }
        }
    });
    return filelist;
}

const files = walkSync(path.join(__dirname, 'src'));

let replacers = [
    { from: /PracticeArea/g, to: 'Project' },
    { from: /practice-areas/g, to: 'projects' },
    { from: /practiceAreas/g, to: 'projects' },
    { from: /practiceArea/g, to: 'project' },
    { from: /practice-area/g, to: 'project' },
    { from: /Lead/g, to: 'Lead' },
    { from: /Leads/g, to: 'leads' },
    { from: /Lead/g, to: 'lead' },
    { from: /PracticeAreaEditor/g, to: 'ProjectEditor' }
];

for (const file of files) {
    // Ignore old folders after copy so they aren't incorrectly modified
    if (file.includes('practice-areas\\') || file.includes('Leads\\')) continue;
    if (file.includes('practice-areas/') || file.includes('Leads/')) continue;

    let content = fs.readFileSync(file, 'utf8');
    let original = content;

    // Ignore changes to models/index.ts since it's already updated
    if (file.replace(/\\/g, '/').includes('models/index.ts')) continue;

    for (const rule of replacers) {
        content = content.replace(rule.from, rule.to);
    }

    if (content !== original) {
        fs.writeFileSync(file, content, 'utf8');
        console.log(`Updated content: ${file}`);
    }
}

console.log('Conversion complete.');
