<template>
  <section id="projects" class="bg-white py-20 md:py-28">
    <div class="max-w-6xl mx-auto px-5 md:px-8">
      <div class="mb-10">
        <h2 class="text-[clamp(2rem,4vw,3.25rem)] leading-[1.08] font-extrabold tracking-[-0.03em] text-navy">
          Projects
        </h2>
        <p class="mt-3 text-[1.0625rem] leading-[1.6] text-ink-muted max-w-[68ch]">
          Sites in Metro Manila, Laguna, Cavite, Batangas, Rizal, Pampanga, Tarlac, Cebu and Davao. Status as of April 2025, from our company profile.
        </p>
      </div>

      <div class="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-6">
        <div class="flex flex-wrap gap-2" role="group" aria-label="Filter projects by discipline">
          <button
            v-for="filter in filters"
            :key="filter.value"
            type="button"
            :aria-pressed="activeTab === filter.value"
            class="min-h-11 px-3.5 text-sm font-medium border transition-colors duration-150 motion-reduce:transition-none cursor-pointer"
            :class="
              activeTab === filter.value
                ? 'bg-cyan text-navy border-navy font-bold'
                : 'bg-white text-ink border-rule hover:border-navy hover:text-navy'
            "
            @click="selectFilter(filter.value)"
          >
            {{ filter.label }}
          </button>
        </div>

        <p aria-live="polite" class="text-sm font-medium text-ink-muted tabular-nums shrink-0">
          Showing {{ filteredProjects.length }} {{ filteredProjects.length === 1 ? 'project' : 'projects' }}
        </p>
      </div>

      <p
        v-if="filteredProjects.length === 0"
        class="py-12 border-y border-rule text-ink-muted"
      >
        No projects in this category yet.
      </p>

      <template v-else>
        <div class="hidden md:block">
          <table class="w-full border-collapse text-left tabular-nums">
            <caption class="sr-only">
              J4MAX Builders project register
            </caption>
            <thead>
              <tr class="border-b border-navy text-sm font-bold text-navy">
                <th scope="col" class="py-3.5 pr-6 w-[34%]">Client / site</th>
                <th scope="col" class="py-3.5 pr-6 w-[52%]">Scope</th>
                <th scope="col" class="py-3.5 w-[14%]">Status</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-rule border-b border-rule">
              <tr
                v-for="(project, index) in filteredProjects"
                :key="`${project.site}-${project.status}`"
                v-show="showAll || index < INITIAL_VISIBLE"
                class="align-top"
              >
                <td class="py-4 pr-6 font-bold text-ink">
                  {{ project.site }}
                </td>
                <td class="py-4 pr-6 text-ink-muted first-letter:uppercase">
                  {{ project.scope }}
                </td>
                <td class="py-4 whitespace-nowrap text-sm" :class="statusClass[project.status]">
                  {{ statusLabel[project.status] }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <ul class="md:hidden border-b border-rule tabular-nums">
          <li
            v-for="(project, index) in filteredProjects"
            :key="`${project.site}-${project.status}`"
            v-show="showAll || index < INITIAL_VISIBLE"
            class="border-t border-rule py-4 space-y-1.5"
          >
            <div class="flex items-baseline justify-between gap-3">
              <p class="font-bold text-ink break-words">
                {{ project.site }}
              </p>
              <span class="shrink-0 text-sm" :class="statusClass[project.status]">
                {{ statusLabel[project.status] }}
              </span>
            </div>
            <p class="text-ink-muted break-words first-letter:uppercase">
              {{ project.scope }}
            </p>
          </li>
        </ul>

        <div v-if="filteredProjects.length > INITIAL_VISIBLE" class="mt-8">
          <button
            type="button"
            :aria-expanded="showAll"
            class="min-h-11 px-5 text-sm font-bold border border-navy bg-white text-navy hover:bg-navy hover:text-on-navy transition-colors duration-150 motion-reduce:transition-none cursor-pointer tabular-nums"
            @click="toggleShowAll"
          >
            {{ showAll ? 'Show fewer' : `Show all ${filteredProjects.length}` }}
          </button>
        </div>
      </template>
    </div>
  </section>
</template>

<script setup>
import { computed, nextTick, ref } from 'vue'

const INITIAL_VISIBLE = 12

const activeTab = ref('all')
const showAll = ref(false)

const filters = [
  { label: 'All', value: 'all' },
  { label: 'Air-conditioning', value: 'hvac' },
  { label: 'Ventilation', value: 'ventilation' },
  { label: 'Fire protection', value: 'fire' },
  { label: 'Mechanical', value: 'mechanical' },
  { label: 'Plumbing', value: 'plumbing' },
  { label: 'Maintenance', value: 'maintenance' }
]

const statusLabel = {
  ongoing: 'Ongoing',
  maintenance: 'Maintenance',
  completed: 'Completed'
}

const statusClass = {
  ongoing: 'font-bold text-navy',
  maintenance: 'font-medium text-ink',
  completed: 'font-medium text-ink-muted'
}

const projects = [
  { site: 'Infinity Square Mall, Quiapo, Manila', scope: 'fire protection works; mechanical ducting works; mechanical piping works; 4th floor kitchen exhaust ducting system', status: 'ongoing', tags: ['fire', 'mechanical', 'ventilation'] },
  { site: 'Teleperformance, Cebu', scope: 'replacement of fire protection pipe riser', status: 'ongoing', tags: ['fire', 'mechanical'] },
  { site: 'TelePhilippines Inc., TP McKinley West', scope: '1-year preventive maintenance, air-conditioning and fire protection', status: 'maintenance', tags: ['maintenance', 'hvac', 'fire'] },
  { site: 'TelePhilippines Inc., Vertis North', scope: '1-year preventive maintenance of VAV, fans and blowers', status: 'maintenance', tags: ['maintenance', 'hvac'] },
  { site: 'Boehringer Ingelheim Business Services Philippines Inc., Alabang', scope: '1-year preventive maintenance; 3-year FDAS preventive maintenance, phases I and II', status: 'maintenance', tags: ['maintenance', 'fire'] },
  { site: 'Boehringer Ingelheim Philippines Inc., Makati', scope: '1-year preventive maintenance', status: 'maintenance', tags: ['maintenance'] },
  { site: 'Safeway Philtech Inc., BSO site', scope: '1-year preventive maintenance', status: 'maintenance', tags: ['maintenance'] },
  { site: 'AIG Philippines Insurance, Inc.', scope: '1-year preventive maintenance', status: 'maintenance', tags: ['maintenance'] },
  { site: 'Shearwater Health Advisors Inc.', scope: '1-year preventive maintenance', status: 'maintenance', tags: ['maintenance'] },
  { site: 'Prime BMD, Makati City', scope: 'installation of air-conditioning units', status: 'completed', tags: ['hvac'] },
  { site: 'Auro Chocolate Factory', scope: 'mechanical works', status: 'completed', tags: ['mechanical'] },
  { site: 'Sta. Rosa Coffee Shop', scope: 'mechanical works', status: 'completed', tags: ['mechanical'] },
  { site: 'Centuria Makati', scope: 'mechanical works', status: 'completed', tags: ['mechanical'] },
  { site: 'TelePhilippines Inc.', scope: 'supply of face cover panel and air-conditioning parts for VRF system', status: 'completed', tags: ['hvac'] },
  { site: 'Safeway Philtech Inc.', scope: 'mechanical ducting works', status: 'completed', tags: ['mechanical', 'ventilation'] },
  { site: "McDonald's Vega", scope: 'mechanical works', status: 'completed', tags: ['mechanical'] },
  { site: 'Cabading Booster Station, Boso-Boso, Antipolo', scope: 'installation of air-conditioning system', status: 'completed', tags: ['hvac'] },
  { site: 'Euro Products Inc.', scope: 'relocation of smoke detectors', status: 'completed', tags: ['fire'] },
  { site: 'JTI, Malvar, Batangas', scope: 'relocation of sprinkler heads', status: 'completed', tags: ['fire'] },
  { site: 'Concentrix', scope: 'mechanical works', status: 'completed', tags: ['mechanical'] },
  { site: "Muntinlupa Municipal Hall (Mayor's Office)", scope: 'mechanical works', status: 'completed', tags: ['mechanical'] },
  { site: 'Tagaytay Brewery', scope: 'fire protection; mechanical works; additional mechanical works', status: 'completed', tags: ['fire', 'mechanical'] },
  { site: 'Army Navy', scope: 'mechanical and ventilation works', status: 'completed', tags: ['mechanical', 'ventilation'] },
  { site: "Max's Restaurant", scope: 'mechanical and ventilation works', status: 'completed', tags: ['mechanical', 'ventilation'] },
  { site: 'Yellow Cab Pizza Co.', scope: 'ventilation system', status: 'completed', tags: ['ventilation'] },
  { site: "McDonald's San Vicente", scope: 'mechanical works', status: 'completed', tags: ['mechanical'] },
  { site: 'Convergys Philippines Inc.', scope: 'installation of VRF air-conditioning units', status: 'completed', tags: ['hvac'] },
  { site: 'Nestlé Warehouse, Tarlac City', scope: 'installation of cold room piping and thermostat', status: 'completed', tags: ['mechanical'] },
  { site: 'Alaska, San Pedro, Laguna', scope: 'installation of exhaust blower and ducting', status: 'completed', tags: ['ventilation'] },
  { site: 'Bangko Sentral ng Pilipinas (Training Center)', scope: 'supply and installation of air-conditioning units; plumbing', status: 'completed', tags: ['hvac', 'plumbing'] },
  { site: 'Republic Cement and Building Materials Inc.', scope: 'supply of double-cylinder air compressor (electric motor driven)', status: 'completed', tags: ['mechanical'] },
  { site: 'E.L Laboratories Inc.', scope: 'installation of AFSS fire protection system', status: 'completed', tags: ['fire'] },
  { site: 'Furukawa, Laguna Technopark, Sta. Rosa', scope: 'installation of air-conditioning duct works', status: 'completed', tags: ['hvac', 'ventilation'] },
  { site: 'Dasmariñas Village, Makati City', scope: 'installation of air-conditioning', status: 'completed', tags: ['hvac'] },
  { site: 'DepEd', scope: 'installation of fresh air system', status: 'completed', tags: ['ventilation'] },
  { site: "McDonald's Checkpoint, Calamba", scope: 'mechanical works', status: 'completed', tags: ['mechanical'] },
  { site: "McDonald's Tagaytay", scope: 'mechanical works', status: 'completed', tags: ['mechanical'] },
  { site: 'SAGIP, Muntinlupa City', scope: 'installation of fresh air system', status: 'completed', tags: ['ventilation'] },
  { site: 'Alabang Public Market, Building A', scope: 'supply and installation of ventilation system', status: 'completed', tags: ['ventilation'] },
  { site: 'Metro Pacific Investments Corporation, 5th floor', scope: 'supply and installation of ventilation system', status: 'completed', tags: ['ventilation'] },
  { site: 'MUFG', scope: 'relocation of fire protection', status: 'completed', tags: ['fire'] },
  { site: 'Texas Roadhouse, Robinsons Magnolia', scope: 'mechanical works', status: 'completed', tags: ['mechanical'] },
  { site: 'Fish Co., Robinsons Magnolia', scope: 'ventilation system', status: 'completed', tags: ['ventilation'] },
  { site: 'Clark Pampanga Airport', scope: 'installation of fire jockey pump; supply of chemical fire extinguishers', status: 'completed', tags: ['fire'] },
  { site: 'TelePhilippines Inc., TP MAAX, Pasay', scope: 'mechanical works', status: 'completed', tags: ['mechanical'] },
  { site: '21 ASEAN Summit Villas', scope: 'installation of 294 air-conditioning units', status: 'completed', tags: ['hvac'] },
  { site: 'iQor Davao', scope: 'mechanical works', status: 'completed', tags: ['mechanical'] },
  { site: 'Betafoam Corporation Warehouse', scope: 'installation of air-conditioning units; fire protection works', status: 'completed', tags: ['hvac', 'fire'] }
]

const filteredProjects = computed(() => {
  if (activeTab.value === 'all') return projects
  return projects.filter((project) => project.tags.includes(activeTab.value))
})

async function toggleShowAll(event) {
  const button = event.currentTarget
  showAll.value = !showAll.value
  if (showAll.value) return
  // collapsing removes rows above the button, so keep the focused button on screen
  await nextTick()
  button.scrollIntoView({ block: 'center', behavior: 'instant' })
}

function selectFilter(value) {
  activeTab.value = value
  showAll.value = false
}
</script>
