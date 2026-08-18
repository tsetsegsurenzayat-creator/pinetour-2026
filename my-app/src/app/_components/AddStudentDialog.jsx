import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {supabaseClient} from "@/lib/supabase-client"
import { Button } from "@/components/ui/button"

export const AddStudentDialog = (props) => {
  const supabase= supabaseClient()
  const selectedClass = props.selectedClass
  const addStudent= async() => {
    await supabase.from('students').insert({
      firstname: 'turuu',
      phoneNumber: '99940545',
      age: 22,
      classId: selectedClass.id,

    })
  }
    return (
       <Dialog open={props.isOpen} onOpenChange={props.openDialog}>    
          <DialogContent>
              <DialogHeader>
                  <DialogTitle>Add students to class</DialogTitle>
                  <input/>
                  <input/>
                  <input/>
                </DialogHeader>
                <Button onClick={addStudent}> Add student</Button>
            </DialogContent>
      </Dialog>

    )
}