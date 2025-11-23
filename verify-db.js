const { createClient } = require('@supabase/supabase-js')
const fs = require('fs')
const path = require('path')

// Load environment variables manually
const envPath = path.join(__dirname, '.env')
const envContent = fs.readFileSync(envPath, 'utf8')

const supabaseUrl = envContent.match(/NEXT_PUBLIC_SUPABASE_URL=(.*)/)[1].trim()
const supabaseServiceKey = envContent.match(/SUPABASE_SERVICE_ROLE_KEY=(.*)/)[1].trim()

const supabase = createClient(supabaseUrl, supabaseServiceKey)

async function verifyTables() {
  console.log('🔍 Verifying database tables...\n')

  const tables = ['users', 'organizations', 'services', 'donation_needs', 'donor_claims']

  for (const table of tables) {
    try {
      const { error } = await supabase.from(table).select('*').limit(0)

      if (error) {
        console.log(`❌ ${table}: NOT FOUND`)
        console.log(`   Error: ${error.message}`)
      } else {
        console.log(`✅ ${table}: EXISTS`)
      }
    } catch (err) {
      console.log(`❌ ${table}: ERROR - ${err.message}`)
    }
  }

  console.log('\n📊 Database Verification Complete\n')
}

verifyTables()
