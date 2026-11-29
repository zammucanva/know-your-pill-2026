/**
 * GENERATED FILE — do not edit by hand.
 *
 * Names and classes only, for the medication pickers on /compare and
 * /interactions. Full records are loaded per drug (see ../use-drugs.ts), so
 * these pages no longer ship the whole registry to the browser.
 *
 * Drift protection: tests/lazy-drug-loading.test.ts asserts this matches the
 * live registry — regenerate with `bun scripts/gen-client-data.ts`.
 */

export interface DrugCatalogClass {
  id: string;
  label: string;
  fullName: string;
  medications: { slug: string; genericName: string }[];
}

export const DRUG_CATALOG: DrugCatalogClass[] = [
  {
    "id": "ssri",
    "label": "SSRIs",
    "fullName": "Selective Serotonin Reuptake Inhibitor",
    "medications": [
      {
        "slug": "sertraline",
        "genericName": "Sertraline"
      },
      {
        "slug": "fluoxetine",
        "genericName": "Fluoxetine"
      },
      {
        "slug": "escitalopram",
        "genericName": "Escitalopram"
      },
      {
        "slug": "paroxetine",
        "genericName": "Paroxetine"
      },
      {
        "slug": "citalopram",
        "genericName": "Citalopram"
      },
      {
        "slug": "fluvoxamine",
        "genericName": "Fluvoxamine"
      }
    ]
  },
  {
    "id": "snri",
    "label": "SNRIs",
    "fullName": "Serotonin-Norepinephrine Reuptake Inhibitor",
    "medications": [
      {
        "slug": "venlafaxine",
        "genericName": "Venlafaxine"
      },
      {
        "slug": "duloxetine",
        "genericName": "Duloxetine"
      },
      {
        "slug": "desvenlafaxine",
        "genericName": "Desvenlafaxine"
      },
      {
        "slug": "levomilnacipran",
        "genericName": "Levomilnacipran"
      },
      {
        "slug": "milnacipran",
        "genericName": "Milnacipran"
      }
    ]
  },
  {
    "id": "ndri",
    "label": "NDRIs",
    "fullName": "Norepinephrine-Dopamine Reuptake Inhibitor",
    "medications": [
      {
        "slug": "bupropion",
        "genericName": "Bupropion"
      }
    ]
  },
  {
    "id": "nassa",
    "label": "NaSSAs",
    "fullName": "Noradrenergic and Specific Serotonergic Antidepressant",
    "medications": [
      {
        "slug": "mirtazapine",
        "genericName": "Mirtazapine"
      }
    ]
  },
  {
    "id": "tca",
    "label": "TCAs",
    "fullName": "Tricyclic Antidepressant",
    "medications": [
      {
        "slug": "amitriptyline",
        "genericName": "Amitriptyline"
      },
      {
        "slug": "clomipramine",
        "genericName": "Clomipramine"
      },
      {
        "slug": "amoxapine",
        "genericName": "Amoxapine"
      },
      {
        "slug": "desipramine",
        "genericName": "Desipramine"
      },
      {
        "slug": "dothiepin",
        "genericName": "Dothiepin"
      },
      {
        "slug": "doxepin",
        "genericName": "Doxepin"
      },
      {
        "slug": "imipramine",
        "genericName": "Imipramine"
      },
      {
        "slug": "lofepramine",
        "genericName": "Lofepramine"
      },
      {
        "slug": "maprotiline",
        "genericName": "Maprotiline"
      },
      {
        "slug": "mianserin",
        "genericName": "Mianserin"
      },
      {
        "slug": "nortriptyline",
        "genericName": "Nortriptyline"
      },
      {
        "slug": "protriptyline",
        "genericName": "Protriptyline"
      },
      {
        "slug": "trimipramine",
        "genericName": "Trimipramine"
      }
    ]
  },
  {
    "id": "atypical-antidepressant",
    "label": "Atypical Antidepressants",
    "fullName": "Atypical (Modulating) Antidepressant",
    "medications": [
      {
        "slug": "tianeptine",
        "genericName": "Tianeptine"
      }
    ]
  },
  {
    "id": "maoi",
    "label": "MAOIs",
    "fullName": "Monoamine Oxidase Inhibitor",
    "medications": [
      {
        "slug": "isocarboxazid",
        "genericName": "Isocarboxazid"
      },
      {
        "slug": "moclobemide",
        "genericName": "Moclobemide"
      },
      {
        "slug": "phenelzine",
        "genericName": "Phenelzine"
      },
      {
        "slug": "selegiline",
        "genericName": "Selegiline"
      },
      {
        "slug": "tranylcypromine",
        "genericName": "Tranylcypromine"
      }
    ]
  },
  {
    "id": "medical-food",
    "label": "Augmentation Agents",
    "fullName": "Medical Food (Folate Augmentation)",
    "medications": [
      {
        "slug": "l-methylfolate",
        "genericName": "L-Methylfolate"
      },
      {
        "slug": "caprylidene",
        "genericName": "Caprylidene"
      }
    ]
  },
  {
    "id": "melatonergic-antidepressant",
    "label": "Melatonergic Antidepressants",
    "fullName": "Melatonin Receptor Agonist and 5-HT2C Antagonist",
    "medications": [
      {
        "slug": "agomelatine",
        "genericName": "Agomelatine"
      }
    ]
  },
  {
    "id": "multimodal-antidepressant",
    "label": "Atypical Antidepressants",
    "fullName": "Multimodal Serotonergic Antidepressant",
    "medications": [
      {
        "slug": "vortioxetine",
        "genericName": "Vortioxetine"
      }
    ]
  },
  {
    "id": "nmda-antidepressant",
    "label": "NMDA Antagonists",
    "fullName": "NMDA Receptor Antagonist",
    "medications": [
      {
        "slug": "ketamine",
        "genericName": "Ketamine"
      }
    ]
  },
  {
    "id": "nri",
    "label": "NRIs",
    "fullName": "Norepinephrine Reuptake Inhibitor",
    "medications": [
      {
        "slug": "reboxetine",
        "genericName": "Reboxetine"
      },
      {
        "slug": "atomoxetine",
        "genericName": "Atomoxetine"
      }
    ]
  },
  {
    "id": "sari",
    "label": "Atypical Antidepressants",
    "fullName": "Serotonin Antagonist and Reuptake Inhibitor",
    "medications": [
      {
        "slug": "nefazodone",
        "genericName": "Nefazodone"
      },
      {
        "slug": "trazodone",
        "genericName": "Trazodone"
      }
    ]
  },
  {
    "id": "spari",
    "label": "Atypical Antidepressants",
    "fullName": "Serotonin Partial Agonist and Reuptake Inhibitor",
    "medications": [
      {
        "slug": "vilazodone",
        "genericName": "Vilazodone"
      }
    ]
  },
  {
    "id": "t3-augmentation",
    "label": "Augmentation Agents",
    "fullName": "Thyroid Hormone Augmentation Agent",
    "medications": [
      {
        "slug": "triiodothyronine",
        "genericName": "Triiodothyronine (T3)"
      }
    ]
  },
  {
    "id": "atypical-antipsychotic",
    "label": "Atypical Antipsychotics",
    "fullName": "Atypical Antipsychotic (Dopamine Partial Agonist)",
    "medications": [
      {
        "slug": "amisulpride",
        "genericName": "Amisulpride"
      },
      {
        "slug": "asenapine",
        "genericName": "Asenapine"
      },
      {
        "slug": "blonanserin",
        "genericName": "Blonanserin"
      },
      {
        "slug": "clozapine",
        "genericName": "Clozapine"
      },
      {
        "slug": "iloperidone",
        "genericName": "Iloperidone"
      },
      {
        "slug": "lurasidone",
        "genericName": "Lurasidone"
      },
      {
        "slug": "olanzapine",
        "genericName": "Olanzapine"
      },
      {
        "slug": "paliperidone",
        "genericName": "Paliperidone"
      },
      {
        "slug": "perospirone",
        "genericName": "Perospirone"
      },
      {
        "slug": "pimavanserin",
        "genericName": "Pimavanserin"
      },
      {
        "slug": "quetiapine",
        "genericName": "Quetiapine"
      },
      {
        "slug": "risperidone",
        "genericName": "Risperidone"
      },
      {
        "slug": "sertindole",
        "genericName": "Sertindole"
      },
      {
        "slug": "sulpiride",
        "genericName": "Sulpiride"
      },
      {
        "slug": "ziprasidone",
        "genericName": "Ziprasidone"
      },
      {
        "slug": "zotepine",
        "genericName": "Zotepine"
      }
    ]
  },
  {
    "id": "dopamine-stabiliser",
    "label": "Atypical Antipsychotics",
    "fullName": "Dopamine-Serotonin Stabiliser (Atypical Antipsychotic)",
    "medications": [
      {
        "slug": "aripiprazole",
        "genericName": "Aripiprazole"
      },
      {
        "slug": "brexpiprazole",
        "genericName": "Brexpiprazole"
      },
      {
        "slug": "cariprazine",
        "genericName": "Cariprazine"
      }
    ]
  },
  {
    "id": "typical-antipsychotic",
    "label": "Typical Antipsychotics",
    "fullName": "Typical (Conventional) Antipsychotic. Phenothiazine",
    "medications": [
      {
        "slug": "chlorpromazine",
        "genericName": "Chlorpromazine"
      },
      {
        "slug": "cyamemazine",
        "genericName": "Cyamemazine"
      },
      {
        "slug": "flupenthixol",
        "genericName": "Flupenthixol"
      },
      {
        "slug": "fluphenazine",
        "genericName": "Fluphenazine"
      },
      {
        "slug": "haloperidol",
        "genericName": "Haloperidol"
      },
      {
        "slug": "loxapine",
        "genericName": "Loxapine"
      },
      {
        "slug": "mesoridazine",
        "genericName": "Mesoridazine"
      },
      {
        "slug": "molindone",
        "genericName": "Molindone"
      },
      {
        "slug": "perphenazine",
        "genericName": "Perphenazine"
      },
      {
        "slug": "pimozide",
        "genericName": "Pimozide"
      },
      {
        "slug": "pipothiazine",
        "genericName": "Pipothiazine"
      },
      {
        "slug": "thioridazine",
        "genericName": "Thioridazine"
      },
      {
        "slug": "thiothixene",
        "genericName": "Thiothixene"
      },
      {
        "slug": "trifluoperazine",
        "genericName": "Trifluoperazine"
      },
      {
        "slug": "zuclopenthixol",
        "genericName": "Zuclopenthixol"
      }
    ]
  },
  {
    "id": "anticonvulsant",
    "label": "Anticonvulsants",
    "fullName": "Anticonvulsant (Calcium Channel α2δ Ligand)",
    "medications": [
      {
        "slug": "gabapentin",
        "genericName": "Gabapentin"
      },
      {
        "slug": "levetiracetam",
        "genericName": "Levetiracetam"
      },
      {
        "slug": "pregabalin",
        "genericName": "Pregabalin"
      },
      {
        "slug": "tiagabine",
        "genericName": "Tiagabine"
      },
      {
        "slug": "topiramate",
        "genericName": "Topiramate"
      },
      {
        "slug": "zonisamide",
        "genericName": "Zonisamide"
      }
    ]
  },
  {
    "id": "mood-stabiliser",
    "label": "Mood Stabilisers",
    "fullName": "Mood Stabiliser. Anticonvulsant",
    "medications": [
      {
        "slug": "carbamazepine",
        "genericName": "Carbamazepine"
      },
      {
        "slug": "lamotrigine",
        "genericName": "Lamotrigine"
      },
      {
        "slug": "lithium",
        "genericName": "Lithium"
      },
      {
        "slug": "oxcarbazepine",
        "genericName": "Oxcarbazepine"
      },
      {
        "slug": "valproate",
        "genericName": "Valproate"
      }
    ]
  },
  {
    "id": "alpha-1-blocker",
    "label": "Alpha-1 Blockers",
    "fullName": "Alpha-1 Adrenergic Blocker",
    "medications": [
      {
        "slug": "prazosin",
        "genericName": "Prazosin"
      }
    ]
  },
  {
    "id": "antihistamine",
    "label": "Antihistamines",
    "fullName": "Sedating Antihistamine",
    "medications": [
      {
        "slug": "diphenhydramine",
        "genericName": "Diphenhydramine"
      },
      {
        "slug": "hydroxyzine",
        "genericName": "Hydroxyzine"
      }
    ]
  },
  {
    "id": "azapirone",
    "label": "Azapirones",
    "fullName": "5-HT1A Partial Agonist Anxiolytic",
    "medications": [
      {
        "slug": "buspirone",
        "genericName": "Buspirone"
      }
    ]
  },
  {
    "id": "benzodiazepine",
    "label": "Benzodiazepines",
    "fullName": "Benzodiazepine (GABA-A PAM)",
    "medications": [
      {
        "slug": "alprazolam",
        "genericName": "Alprazolam"
      },
      {
        "slug": "chlordiazepoxide",
        "genericName": "Chlordiazepoxide"
      },
      {
        "slug": "clonazepam",
        "genericName": "Clonazepam"
      },
      {
        "slug": "clorazepate",
        "genericName": "Clorazepate"
      },
      {
        "slug": "diazepam",
        "genericName": "Diazepam"
      },
      {
        "slug": "loflazepate",
        "genericName": "Loflazepate"
      },
      {
        "slug": "lorazepam",
        "genericName": "Lorazepam"
      },
      {
        "slug": "midazolam",
        "genericName": "Midazolam"
      },
      {
        "slug": "oxazepam",
        "genericName": "Oxazepam"
      }
    ]
  },
  {
    "id": "benzodiazepine-antidote",
    "label": "Benzodiazepine Antagonists",
    "fullName": "Benzodiazepine Receptor Antagonist",
    "medications": [
      {
        "slug": "flumazenil",
        "genericName": "Flumazenil"
      }
    ]
  },
  {
    "id": "beta-blocker",
    "label": "Beta-Blockers",
    "fullName": "Non-Selective Beta-Adrenergic Blocker",
    "medications": [
      {
        "slug": "propranolol",
        "genericName": "Propranolol"
      }
    ]
  },
  {
    "id": "benzodiazepine-hypnotic",
    "label": "Benzodiazepine Hypnotics",
    "fullName": "Benzodiazepine Hypnotic (GABA-A PAM)",
    "medications": [
      {
        "slug": "estazolam",
        "genericName": "Estazolam"
      },
      {
        "slug": "flunitrazepam",
        "genericName": "Flunitrazepam"
      },
      {
        "slug": "flurazepam",
        "genericName": "Flurazepam"
      },
      {
        "slug": "quazepam",
        "genericName": "Quazepam"
      },
      {
        "slug": "temazepam",
        "genericName": "Temazepam"
      },
      {
        "slug": "triazolam",
        "genericName": "Triazolam"
      }
    ]
  },
  {
    "id": "dora",
    "label": "Orexin Antagonists",
    "fullName": "Dual Orexin Receptor Antagonist",
    "medications": [
      {
        "slug": "suvorexant",
        "genericName": "Suvorexant"
      }
    ]
  },
  {
    "id": "melatonin-agonist",
    "label": "Melatonin Agonists",
    "fullName": "Melatonin MT1/MT2 Receptor Agonist",
    "medications": [
      {
        "slug": "ramelteon",
        "genericName": "Ramelteon"
      },
      {
        "slug": "tasimelteon",
        "genericName": "Tasimelteon"
      }
    ]
  },
  {
    "id": "z-drug",
    "label": "Non-Benzodiazepine Hypnotics",
    "fullName": "Non-Benzodiazepine Hypnotic (Z-Drug)",
    "medications": [
      {
        "slug": "eszopiclone",
        "genericName": "Eszopiclone"
      },
      {
        "slug": "zaleplon",
        "genericName": "Zaleplon"
      },
      {
        "slug": "zolpidem",
        "genericName": "Zolpidem"
      },
      {
        "slug": "zopiclone",
        "genericName": "Zopiclone"
      }
    ]
  },
  {
    "id": "alpha-2-agonist",
    "label": "Alpha-2 Agonists",
    "fullName": "Alpha-2 Adrenergic Agonist",
    "medications": [
      {
        "slug": "clonidine",
        "genericName": "Clonidine"
      },
      {
        "slug": "guanfacine",
        "genericName": "Guanfacine"
      }
    ]
  },
  {
    "id": "stimulant",
    "label": "Stimulants",
    "fullName": "CNS Stimulant (Dopamine-Norepinephrine Releasing Agent)",
    "medications": [
      {
        "slug": "dexamphetamine",
        "genericName": "Dextroamphetamine (d-Amphetamine)"
      },
      {
        "slug": "amphetamine",
        "genericName": "Amphetamine (d,l)"
      },
      {
        "slug": "lisdexamfetamine",
        "genericName": "Lisdexamfetamine"
      },
      {
        "slug": "dexmethylphenidate",
        "genericName": "Dexmethylphenidate"
      },
      {
        "slug": "methylphenidate",
        "genericName": "Methylphenidate (d,l)"
      },
      {
        "slug": "pemoline",
        "genericName": "Pemoline"
      }
    ]
  },
  {
    "id": "wake-promoting-agent",
    "label": "Wake-Promoting Agents",
    "fullName": "Wake-Promoting Agent (Dopamine Transporter Inhibitor)",
    "medications": [
      {
        "slug": "armodafinil",
        "genericName": "Armodafinil"
      },
      {
        "slug": "modafinil",
        "genericName": "Modafinil"
      }
    ]
  },
  {
    "id": "ache-inhibitor",
    "label": "Cholinesterase Inhibitors",
    "fullName": "Acetylcholinesterase Inhibitor",
    "medications": [
      {
        "slug": "donepezil",
        "genericName": "Donepezil"
      },
      {
        "slug": "galantamine",
        "genericName": "Galantamine"
      },
      {
        "slug": "rivastigmine",
        "genericName": "Rivastigmine"
      },
      {
        "slug": "tacrine",
        "genericName": "Tacrine"
      }
    ]
  },
  {
    "id": "nmda-antagonist",
    "label": "NMDA Antagonists",
    "fullName": "NMDA Receptor Antagonist (Dementia)",
    "medications": [
      {
        "slug": "memantine",
        "genericName": "Memantine"
      },
      {
        "slug": "dextromethorphan",
        "genericName": "Dextromethorphan"
      }
    ]
  },
  {
    "id": "sud-treatment",
    "label": "Alcohol Dependence Treatments",
    "fullName": "Alcohol Dependence Treatment Agent",
    "medications": [
      {
        "slug": "acamprosate",
        "genericName": "Acamprosate"
      },
      {
        "slug": "buprenorphine",
        "genericName": "Buprenorphine"
      },
      {
        "slug": "disulfiram",
        "genericName": "Disulfiram"
      },
      {
        "slug": "nalmefene",
        "genericName": "Nalmefene"
      },
      {
        "slug": "naltrexone",
        "genericName": "Naltrexone"
      },
      {
        "slug": "naltrexone-bupropion",
        "genericName": "Naltrexone-Bupropion"
      },
      {
        "slug": "varenicline",
        "genericName": "Varenicline"
      }
    ]
  },
  {
    "id": "anticholinergic",
    "label": "Anticholinergics",
    "fullName": "Anticholinergic Antiparkinsonian Agent",
    "medications": [
      {
        "slug": "benztropine",
        "genericName": "Benztropine"
      },
      {
        "slug": "trihexyphenidyl",
        "genericName": "Trihexyphenidyl"
      }
    ]
  },
  {
    "id": "libido-enhancer",
    "label": "Libido Enhancers",
    "fullName": "Serotonin-Dopamine Modulator (HSDD)",
    "medications": [
      {
        "slug": "flibanserin",
        "genericName": "Flibanserin"
      }
    ]
  },
  {
    "id": "sodium-oxybate",
    "label": "Narcolepsy Agents",
    "fullName": "GHB (Cataplexy & Excessive Daytime Sleepiness)",
    "medications": [
      {
        "slug": "sodium-oxybate",
        "genericName": "Sodium Oxybate"
      }
    ]
  },
  {
    "id": "weight-management",
    "label": "Weight Management Agents",
    "fullName": "5-HT2C Agonist (Weight Management)",
    "medications": [
      {
        "slug": "lorcaserin",
        "genericName": "Lorcaserin"
      },
      {
        "slug": "phentermine-topiramate",
        "genericName": "Phentermine-Topiramate"
      }
    ]
  }
];

export const DRUG_SLUGS: string[] = DRUG_CATALOG.flatMap((c) => c.medications.map((m) => m.slug));

