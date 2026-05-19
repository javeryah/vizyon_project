import re

with open('app/page.tsx', 'r') as f:
    content = f.read()

# 1. Add imports
content = content.replace('"use client"\n', '"use client"\n\nimport { useState } from "react"\nimport Footer from "@/components/footer"\n')

# 2. Add state and flex layout
content = content.replace(
    'export default function LandingPage() {\n  return (\n    <div className="min-h-screen bg-[#f7f9fb] selection:bg-blue-100 selection:text-blue-900">',
    'export default function LandingPage() {\n  const [activeComponent, setActiveComponent] = useState(\'home\');\n\n  return (\n    <div className="min-h-screen bg-[#f7f9fb] selection:bg-blue-100 selection:text-blue-900 flex flex-col">'
)

# 3. Update Navbar
navbar_old = """                <NavItem href="/">Home</NavItem>
                <NavItem href="#features">Features</NavItem>
                <NavItem href="#universities">Universities</NavItem>
                <NavItem href="#">Scholarships</NavItem>
                <NavItem href="#">About</NavItem>"""
navbar_new = """                <NavItem isActive={activeComponent === 'home'} onClick={() => setActiveComponent('home')}>Home</NavItem>
                <NavItem isActive={activeComponent === 'features'} onClick={() => setActiveComponent('features')}>Features</NavItem>
                <NavItem isActive={activeComponent === 'universities'} onClick={() => setActiveComponent('universities')}>Universities</NavItem>
                <NavItem isActive={activeComponent === 'scholarships'} onClick={() => setActiveComponent('scholarships')}>Scholarships</NavItem>"""
content = content.replace(navbar_old, navbar_new)

# 4. Remove Insights Bar
insights_bar = """              <div className="mt-8 p-4 rounded-2xl bg-blue-50/50 border border-blue-100/50 flex items-start gap-3">
                <div className="bg-blue-100 p-2 rounded-lg text-blue-700">
                  <Sparkles size={18} />
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  <span className="font-bold text-[#001e40]">Insight:</span> Focusing on extracurricular portfolio projects increases your ranking by 15%.
                </p>
              </div>"""
content = content.replace(insights_bar, "")

# 5. Fix spacing & Apply conditionals
# Replace main opening
content = content.replace('<main className="pt-24 overflow-hidden">', '<main className="pt-24 flex-grow overflow-hidden">')

# Wrap Hero Section
content = content.replace('        {/* Hero Section */}', '        {activeComponent === \'home\' && (\n          <>\n            {/* Hero Section */}')

# Move Stats Section to be after Hero Section
# To do this safely, we need to extract Stats Section and place it under Hero Section
stats_start = content.find('        {/* Stats Section */}')
stats_end = content.find('        </section>', stats_start) + len('        </section>')
stats_section = content[stats_start:stats_end]

content = content[:stats_start] + content[stats_end:]

# Now place Stats section and close the fragment
features_start = content.find('        {/* Features Section */}')
content = content[:features_start] + stats_section + '\n          </>\n        )}\n\n' + content[features_start:]

# Wrap Features Section
content = content.replace('        {/* Features Section */}', '        {activeComponent === \'features\' && (\n        {/* Features Section */}')
content = content.replace('        {/* Featured Universities */}', '        )}\n\n        {activeComponent === \'universities\' && (\n        {/* Featured Universities */}')

# Close Universities and add Scholarships
# End of Universities is before Stats Section (which we moved) so it's before `      </main>`
main_close = content.find('      </main>')
content = content[:main_close] + '        )}\n\n        {activeComponent === \'scholarships\' && (\n          <section className="max-w-7xl mx-auto px-6 py-24 text-center min-h-[50vh] flex flex-col justify-center items-center">\n            <h2 className="text-4xl font-bold text-[#001e40] mb-4">Scholarships</h2>\n            <p className="text-slate-500">Scholarship finder coming soon.</p>\n          </section>\n        )}\n' + content[main_close:]

# Fix Spacing for Features Section
content = content.replace('<section id="features" className="max-w-7xl mx-auto px-6 py-24">', '<section id="features" className="max-w-7xl mx-auto px-6 py-12">')
content = content.replace('<div className="text-center mb-20">', '<div className="text-center mb-12">')

# Replace Footer
footer_old_start = content.find('      {/* Footer */}')
footer_old_end = content.find('    </div>\n  )\n}')
if footer_old_start != -1 and footer_old_end != -1:
    content = content[:footer_old_start] + '      <Footer />\n' + content[footer_old_end:]

# Update NavItem definition
navitem_old = """function NavItem({ href, children }: { href: string, children: React.ReactNode }) {
  return (
    <NavigationMenuItem>
      <NavigationMenuLink 
        render={<Link href={href} />}
        className={`${navigationMenuTriggerStyle()} bg-transparent text-slate-600 font-semibold hover:text-[#001e40]`}
      >
        {children}
      </NavigationMenuLink>
    </NavigationMenuItem>
  )
}"""
navitem_new = """function NavItem({ onClick, children, isActive }: { onClick: () => void, children: React.ReactNode, isActive?: boolean }) {
  return (
    <NavigationMenuItem>
      <button 
        onClick={onClick}
        className={`${navigationMenuTriggerStyle()} bg-transparent ${isActive ? 'text-[#001e40]' : 'text-slate-600'} font-semibold hover:text-[#001e40]`}
      >
        {children}
      </button>
    </NavigationMenuItem>
  )
}"""
content = content.replace(navitem_old, navitem_new)

# Remove FooterCol and SocialIcon definitions
footer_col_start = content.find('function FooterCol')
if footer_col_start != -1:
    content = content[:footer_col_start]

with open('app/page.tsx', 'w') as f:
    f.write(content)
